import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { abreEm, noAr, preco } from '@/pecas'
import { email, gravar } from '@/db'
import { ContagemCurta } from '../../contagem'
import { Galeria } from './galeria'

async function queroEssa(slug: string, form: FormData) {
  'use server'
  const p = noAr.find(p => p.slug === slug)
  const e = email(form.get('email'))
  const tamanho = String(form.get('tamanho'))
  if (!p) return
  // sem JS no cliente: o erro volta pela URL com o tamanho marcado; o e-mail se perde, por isso o pattern no campo
  const ok = p.tamanhos.includes(tamanho)
  const erro = !e ? 'email' : !ok ? 'tamanho' : null
  if (erro) redirect(`/pecas/${slug}?erro=${erro}${ok ? `&tam=${tamanho}` : ''}#quero`)
  // um interesse por e-mail e peça: repetir troca o tamanho
  await gravar('ignis_interests', { email: e, piece_slug: slug, size: tamanho }, 'email,piece_slug', 'merge')
  redirect(`/pecas/${slug}?ok=1&tam=${tamanho}#quero`)
}

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ ok?: string; tam?: string; erro?: string }> }

const achar = async ({ params }: Props) => {
  const { slug } = await params
  return noAr.find(p => p.slug === slug) ?? notFound()
}

export const generateStaticParams = () => noAr.map(p => ({ slug: p.slug }))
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
      <Galeria fotos={p.fotos} />
      <form className="info" id="quero" action={queroEssa.bind(null, p.slug)}>
        <nav className="mono trilha" aria-label="Você está em"><Link href="/">INÍCIO</Link> / {p.drop.split(' — ')[0].toUpperCase()} / {p.nome.toUpperCase()}</nav>
        <div className="cabeca">
          <span className="tag">AINDA NÃO ESTÁ À VENDA</span>
          <h1>{p.nome}</h1>
          <p className="preco">{preco(p)}</p>
        </div>
        <div className="bloco">
          <span className="mono">COLORWAY — {p.drop.split(' — ')[1].toUpperCase()}</span>
          <span className="amostra" style={{ background: p.cor }} />
        </div>
        {ok ? <div role="status" className="feito">
          <p className="feito-titulo">Anotado<span className="ponto" aria-hidden /></p>
          <p>{tam && p.tamanhos.includes(tam) && `Tamanho ${tam}. `}A gente avisa quando sair.</p>
          <div className="feito-acoes">
            <Link href={`?tam=${tam ?? ''}#quero`}>Trocar o tamanho</Link>
            <a href="https://instagram.com/igniswear.br">Segue @igniswear.br →</a>
          </div>
        </div> : <>
          <fieldset className="sizes">
            <legend className="mono">TAMANHO</legend>
            {p.tamanhos.map(t => (
              <label key={t}><input type="radio" name="tamanho" value={t} defaultChecked={t === tam} required />{t}</label>
            ))}
          </fieldset>
          <div className="bloco">
            <input name="email" type="email" required pattern="[^\s@]+@[^\s@]+\.[^\s@]+" maxLength={254} placeholder="seu e-mail" aria-label="seu e-mail" />
            {erro && erros[erro] && <p role="alert" className="erro">{erros[erro]}</p>}
            <button className="cta">quero essa</button>
            <p className="garantia">Nada é cobrado. A gente só avisa quando sair.</p>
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
            <p>Ainda não está à venda. Você escolhe o tamanho, deixa o e-mail e a gente avisa quando sair. Mandar de novo troca o tamanho.</p>
          </details>
        </div>
      </form>
    </main>
  )
}
