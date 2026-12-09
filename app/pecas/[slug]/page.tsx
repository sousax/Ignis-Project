import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { pecas, preco } from '@/pecas'

// ainda não grava: "Quero essa e lista de espera gravando" liga ao Supabase
async function queroEssa() {
  'use server'
}

type Props = { params: Promise<{ slug: string }> }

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
  return (
    <main className="peca">
      <div className="galeria">
        {p.fotos.map(f => <img key={f.src} src={f.src} alt={f.alt} />)}
      </div>
      <form className="info" action={queroEssa}>
        <h1>{p.nome}</h1>
        <div className="preco">{p.drop} · {preco(p)} (preço fictício, ainda não vendemos)</div>
        <p>{p.descricao}</p>
        <fieldset className="tams">
          <legend>Tamanho</legend>
          {p.tamanhos.map(t => (
            <label key={t}><input type="radio" name="tamanho" value={t} required />{t}</label>
          ))}
        </fieldset>
        <input name="email" type="email" required placeholder="seu e-mail" aria-label="seu e-mail" />
        <button className="cta">quero essa</button>
      </form>
    </main>
  )
}
