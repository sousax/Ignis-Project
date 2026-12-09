import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { pecas, preco } from '@/pecas'
import { email, gravar } from '@/db'

async function queroEssa(slug: string, form: FormData) {
  'use server'
  const p = pecas.find(p => p.slug === slug)
  const e = email(form.get('email'))
  const tamanho = String(form.get('tamanho'))
  if (!p || !e || !p.tamanhos.includes(tamanho)) return
  // um interesse por e-mail e peça: repetir troca o tamanho
  await gravar('ignis_interests', { email: e, piece_slug: slug, size: tamanho }, 'email,piece_slug', 'merge')
  redirect(`/pecas/${slug}?ok=1`)
}

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ ok?: string }> }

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
  const { ok } = await props.searchParams
  return (
    <main className="peca">
      <div className="galeria">
        {p.fotos.map(f => <img key={f.src} src={f.src} alt={f.alt} />)}
      </div>
      <form className="info" action={queroEssa.bind(null, p.slug)}>
        <p className="eyebrow"><b /> {p.drop.toUpperCase()}</p>
        <h1>{p.nome}</h1>
        <div className="preco">{p.drop} · {preco(p)} · ainda não está à venda</div>
        <p>{p.descricao}</p>
        <fieldset className="sizes">
          <legend>Tamanho</legend>
          {p.tamanhos.map(t => (
            <label key={t}><input type="radio" name="tamanho" value={t} required />{t}</label>
          ))}
        </fieldset>
        {ok ? <p role="status">Anotado. A gente avisa quando sair.</p> : <>
          <input name="email" type="email" required placeholder="seu e-mail" aria-label="seu e-mail" />
          <button className="button primary">quero essa</button>
        </>}
      </form>
    </main>
  )
}
