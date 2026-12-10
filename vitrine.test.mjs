// Seam única: HTTP entra no app, Supabase REST sai. Roda depois de `next build` (ver `pnpm test`).
import { test, before, after, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { spawn } from 'node:child_process'

// Supabase falso: guarda cada requisição e responde com `status`.
let recebidas = []
let status = 201
const supabase = createServer((req, res) => {
  let corpo = ''
  req.on('data', c => (corpo += c))
  req.on('end', () => {
    // 'http://x' é só base pro parse: req.url vem relativo (path + query).
    recebidas.push({ url: new URL(req.url, 'http://x'), headers: req.headers, corpo })
    res.writeHead(status).end()
  })
})

let app, base
before(async () => {
  await new Promise(r => supabase.listen(0, '127.0.0.1', r))
  const porta = await new Promise(r => { const s = createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)) }) })
  base = `http://127.0.0.1:${porta}`
  app = spawn('node_modules/.bin/next', ['start', '-p', porta, '-H', '127.0.0.1'], {
    env: { ...process.env, SUPABASE_URL: `http://127.0.0.1:${supabase.address().port}`, SUPABASE_SERVICE_ROLE_KEY: 'chave-falsa' },
    stdio: ['ignore', 'ignore', 'inherit'],
  })
  for (let i = 0; ; i++) {
    try { if ((await fetch(base)).ok) break } catch {}
    if (i > 100) throw new Error('app não subiu')
    await new Promise(r => setTimeout(r, 200))
  }
})
after(() => { app?.kill(); supabase.close() })
beforeEach(() => { recebidas = []; status = 201 })

// Envia o form da página como um navegador sem JS: lê os campos ocultos (id da action) do HTML.
async function enviar(caminho, campos) {
  const url = new URL(caminho, base)
  const form = (await (await fetch(url)).text()).match(/<form[^>]*>([\s\S]*?)<\/form>/)[1]
  const dados = new FormData()
  for (const [, nome, valor] of form.matchAll(/<input type="hidden" name="([^"]+)"(?: value="([^"]*)")?/g))
    dados.append(nome, (valor ?? '').replace(/&#(x?)([0-9a-f]+);/gi, (_, x, n) => String.fromCodePoint(parseInt(n, x ? 16 : 10)))
      .replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&'))
  for (const [k, v] of Object.entries(campos)) dados.append(k, v)
  return fetch(url, { method: 'POST', headers: { origin: base }, body: dados, redirect: 'manual' })
}
const entrarNaLista = email => enviar('/', { email })

test('lista de espera grava o e-mail normalizado e confirma', async () => {
  const r = await entrarNaLista('  Teste@Ignis.TEST ')
  assert.equal(recebidas.length, 1)
  const [req] = recebidas
  assert.equal(req.url.pathname, '/rest/v1/ignis_waitlist')
  assert.equal(req.url.searchParams.get('on_conflict'), 'email')
  assert.match(req.headers.prefer, /resolution=ignore-duplicates/)
  assert.deepEqual(JSON.parse(req.corpo), { email: 'teste@ignis.test' })
  const destino = new URL(r.headers.get('location'), base)
  assert.equal(destino.searchParams.get('ok'), '1')
  assert.match(await (await fetch(destino)).text(), /Você está na lista\./)
})

test('lista de espera recusa e-mail inválido com mensagem', async () => {
  const r = await entrarNaLista('nao-e-email')
  assert.equal(recebidas.length, 0)
  const destino = new URL(r.headers.get('location'), base)
  assert.equal(destino.searchParams.get('erro'), 'email')
  const html = await (await fetch(destino)).text()
  assert.match(html, /Esse e-mail não parece certo/)
  assert.doesNotMatch(html, /Você está na lista\./)
})

test('lista de espera não confirma se o Supabase falha', async () => {
  status = 500
  const r = await entrarNaLista('teste@ignis.test')
  assert.equal(recebidas.length, 1)
  assert.equal(r.headers.get('location'), null)
  assert.doesNotMatch(await r.text(), /Você está na lista\./)
})

const peca = '/pecas/camiseta-ignis-flame'
const queroEssa = campos => enviar(peca, campos)

test('quero essa grava e-mail normalizado, peça e tamanho com merge e confirma', async () => {
  const r = await queroEssa({ tamanho: 'GG', email: '  Teste@Ignis.TEST ' })
  assert.equal(recebidas.length, 1)
  const [req] = recebidas
  assert.equal(req.url.pathname, '/rest/v1/ignis_interests')
  assert.equal(req.url.searchParams.get('on_conflict'), 'email,piece_slug')
  assert.match(req.headers.prefer, /resolution=merge-duplicates/)
  assert.deepEqual(JSON.parse(req.corpo), { email: 'teste@ignis.test', piece_slug: 'camiseta-ignis-flame', size: 'GG' })
  const destino = new URL(r.headers.get('location'), base)
  assert.equal(destino.pathname, peca)
  const html = await (await fetch(destino)).text()
  assert.match(html, /role="status"[^>]*>.*Anotado/s)
  assert.match(html.replace(/<[^>]*>/g, ''), /Tamanho GG\. A gente avisa quando sair\./)
  // trocar o tamanho volta ao formulário com o tamanho já marcado
  assert.match(html, /href="\?tam=GG#quero"/)
  const troca = await (await fetch(base + peca + '?tam=GG')).text()
  assert.match(troca, /value="GG" checked=""|checked="" [^>]*value="GG"/)
})

test('quero essa repetido com outro tamanho grava o novo tamanho com merge', async () => {
  await queroEssa({ tamanho: 'GG', email: 'teste@ignis.test' })
  await queroEssa({ tamanho: 'M', email: 'teste@ignis.test' })
  assert.equal(recebidas.length, 2)
  assert.equal(recebidas[1].url.pathname, '/rest/v1/ignis_interests')
  assert.equal(recebidas[1].url.searchParams.get('on_conflict'), 'email,piece_slug')
  assert.match(recebidas[1].headers.prefer, /resolution=merge-duplicates/)
  assert.equal(JSON.parse(recebidas[1].corpo).size, 'M')
})

test('quero essa não confirma se o Supabase falha', async () => {
  status = 500
  const r = await queroEssa({ tamanho: 'M', email: 'teste@ignis.test' })
  assert.equal(recebidas.length, 1)
  assert.equal(r.headers.get('location'), null)
  assert.doesNotMatch(await r.text(), /Anotado/)
})

for (const [caso, campos, erro, mensagem] of [
  ['tamanho fora da peça', { tamanho: 'XG', email: 'teste@ignis.test' }, 'tamanho', /Escolhe um tamanho\./],
  ['e-mail inválido', { tamanho: 'M', email: 'nao-e-email' }, 'email', /Esse e-mail não parece certo/],
  ['sem tamanho', { email: 'teste@ignis.test' }, 'tamanho', /Escolhe um tamanho\./],
]) test(`quero essa recusa ${caso} com mensagem`, async () => {
  const r = await queroEssa(campos)
  assert.equal(recebidas.length, 0)
  const destino = new URL(r.headers.get('location'), base)
  assert.equal(destino.searchParams.get('erro'), erro)
  const html = await (await fetch(destino)).text()
  assert.match(html, mensagem)
  assert.doesNotMatch(html, /Anotado/)
})

test('home mostra os textos finais', async () => {
  const html = await (await fetch(base)).text()
  assert.match(html, /Quem veste, <em>acende\.<\/em>/)
  assert.match(html, /<meta name="description" content="Quem veste, acende\."/)
  assert.match(html, /Lista de espera/)
  assert.match(html, /ver peças →/)
  assert.match(html, /<button[^>]*>me avisa<\/button>/)
})

test('página da peça mostra os textos finais', async () => {
  const html = await (await fetch(base + peca)).text()
  assert.match(html, /quero essa/)
  // texto visível: sem tags nem os <!-- --> que o React põe entre interpolações
  assert.match(html, /<p class="preco">R\$\s149,00<\/p>/)
  // sem parcelas enquanto não está à venda
  assert.doesNotMatch(html, /sem juros/)
  assert.match(html, /Nada é cobrado\. A gente só avisa quando sair\./)
  assert.match(html, /Ainda não está à venda\. Você escolhe o tamanho/)
  assert.match(html, /<p>Oversized, algodão, chamas tribais em preto sobre cinza lavado\. Uma peça, um colorway\.<\/p>/)
  assert.doesNotMatch(html, /fictício/i)
})

test('erro de e-mail volta com o tamanho escolhido marcado', async () => {
  const r = await queroEssa({ tamanho: 'G', email: 'nao-e-email' })
  const destino = new URL(r.headers.get('location'), base)
  assert.equal(destino.searchParams.get('tam'), 'G')
  const html = await (await fetch(destino)).text()
  assert.match(html, /value="G" checked=""|checked="" [^>]*value="G"/)
})

test('peça inexistente dá 404', async () => {
  assert.equal((await fetch(base + '/pecas/nao-existe')).status, 404)
})
