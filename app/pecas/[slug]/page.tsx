import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { pecas, preco } from '@/pecas'
import { email, gravar } from '@/db'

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
        <h1>{p.nome}</h1>
        <p className="drop">{p.drop}</p>
        <p className="preco">{preco(p)}</p>
        <p>{p.descricao}</p>
        {ok ? <div role="status" className="feito">
          <p>Anotado. A gente avisa quando sair.</p>
          {tam && p.tamanhos.includes(tam) && <p>Tamanho {tam}.</p>}
        </div> : <>
          <fieldset className="sizes">
            <legend>Tamanho</legend>
            {p.tamanhos.map(t => (
              <label key={t}><input type="radio" name="tamanho" value={t} required />{t}</label>
            ))}
          </fieldset>
          <input name="email" type="email" required placeholder="seu e-mail" aria-label="seu e-mail" />
          {erro && erros[erro] && <p role="alert" className="erro">{erros[erro]}</p>}
          <button className="button primary">quero essa</button>
          <p className="nota">Ainda não está à venda. Nada é cobrado: a gente só avisa quando sair.</p>
        </>}
      </form>
    </main>
  )
}
