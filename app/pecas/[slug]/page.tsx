import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { abreEm, parcelas, pecas, preco } from '@/pecas'
import { email, gravar } from '@/db'
import { ContagemCurta } from '../../contagem'

async function queroEssa(slug: string, form: FormData) {
  'use server'
  const p = pecas.find(p => p.slug === slug)
  const e = email(form.get('email'))
  const tamanho = String(form.get('tamanho'))
  if (!p) return
  // sem JS no cliente: o erro volta pela URL e o e-mail digitado se perde
  const erro = !e ? 'email' : !p.tamanhos.includes(tamanho) ? 'tamanho' : null
  if (erro) redirect(`/pecas/${slug}?erro=${erro}#quero`)
  // um interesse por e-mail e peça: repetir troca o tamanho
  await gravar('ignis_interests', { email: e, piece_slug: slug, size: tamanho }, 'email,piece_slug', 'merge')
  redirect(`/pecas/${slug}?ok=1&tam=${tamanho}#quero`)
}

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ ok?: string; tam?: string; erro?: string }> }

const achar = async ({ params }: Props) => {
  const { slug } = await params
  return pecas.find(p => p.slug === slug) ?? notFound()
}

export const generateStaticParams = () => pecas.map(p => ({ slug: p.slug }))
export const dynamicParams = false

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await achar(props)
  return { title: `${p.nome} · Ignis`, description: p.descricao }
}

export default async function PaginaDaPeca(props: Props) {
  const p = await achar(props)
  const { ok, tam, erro } = await props.searchParams
  const erros: Record<string, string> = { email: 'Esse e-mail não parece certo. Confere e manda de novo.', tamanho: 'Escolhe um tamanho.' }
  return (
    <main className="peca">
      <div className="galeria">
        {p.fotos.map(f => <img key={f.src} src={f.src} alt={f.alt} />)}
      </div>
      <form className="info" id="quero" action={queroEssa.bind(null, p.slug)}>
        <nav className="mono trilha" aria-label="Você está em"><Link href="/">INÍCIO</Link> / {p.drop.split(' — ')[0].toUpperCase()} / {p.nome.toUpperCase()}</nav>
        <div className="cabeca">
          <span className="tag">AINDA NÃO ESTÁ À VENDA</span>
          <h1>{p.nome}</h1>
          <div className="precos"><p className="preco">{preco(p)}</p><span>{parcelas(p)}</span></div>
        </div>
        <div className="bloco">
          <span className="mono">COLORWAY — {p.drop.split(' — ')[1].toUpperCase()}</span>
          <span className="amostra" style={{ background: p.cor }} />
        </div>
        {ok ? <div role="status" className="feito">
          <p>Anotado. A gente avisa quando sair.</p>
          {tam && p.tamanhos.includes(tam) && <p>Tamanho {tam}.</p>}
        </div> : <>
          <fieldset className="sizes">
            <legend className="mono">TAMANHO</legend>
            {p.tamanhos.map(t => (
              <label key={t}><input type="radio" name="tamanho" value={t} required />{t}</label>
            ))}
          </fieldset>
          <div className="bloco">
            <input name="email" type="email" required placeholder="seu e-mail" aria-label="seu e-mail" />
            {erro && erros[erro] && <p role="alert" className="erro">{erros[erro]}</p>}
            <button className="cta">quero essa</button>
            <div className="mono abre"><span>ABRE EM</span><ContagemCurta alvo={abreEm} /></div>
          </div>
        </>}
        <div className="acordeao">
          <details name="info" open>
            <summary>Descrição</summary>
            <p>{p.descricao}</p>
          </details>
          <details name="info">
            <summary>Como funciona</summary>
            <p>Ainda não está à venda. Nada é cobrado: a gente só avisa quando sair. Mandar de novo troca o tamanho.</p>
          </details>
        </div>
      </form>
    </main>
  )
}
