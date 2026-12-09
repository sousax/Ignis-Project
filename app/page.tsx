import { Fragment } from 'react'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { pecas, preco } from '@/pecas'
import { email, gravar } from '@/db'

async function entrarNaLista(form: FormData) {
  'use server'
  const e = email(form.get('email'))
  // sem JS no cliente: o erro volta pela URL
  if (!e) redirect('/?erro=email#lista')
  await gravar('ignis_waitlist', { email: e }, 'email', 'ignore')
  redirect('/?ok=1#lista')
}

export default async function Home({ searchParams }: { searchParams: Promise<{ ok?: string; erro?: string }> }) {
  const { ok, erro } = await searchParams
  const p = pecas[0]
  return (
    <main>
      <section className="hero">
        <img className="hero-image" src="/pecas/camiseta-ignis-flame/capa.webp" alt="Dois modelos com a camiseta cinza de chamas pretas, de frente e de costas" />
        <div className="hero-content">
          <h1>
            {'Roupa feita de fogo lento'.split(' ').map((w, i, ws) => (
              <Fragment key={w}><span className="mascara"><span style={{ '--i': i } as React.CSSProperties}>{w}</span></span>{i < ws.length - 1 && ' '}</Fragment>
            ))}
            <span className="ponto">.</span>
          </h1>
          <p>Poucas peças, um colorway cada.</p>
          <Link className="button primary" href={`/pecas/${p.slug}`}>ver a peça →</Link>
        </div>
      </section>
      <section className="vitrine">
        <Link className="vitrine-fotos" href={`/pecas/${p.slug}`}>
          {p.fotos.slice(0, 2).map(f => <img key={f.src} src={f.src} alt={f.alt} />)}
        </Link>
        <div className="vitrine-meta">
          <h2><Link href={`/pecas/${p.slug}`}>{p.nome}</Link></h2>
          <p>{p.drop} · {preco(p)}</p>
        </div>
      </section>
      <section className="fit" id="lista">
        <div className="fit-image"><img src="/pecas/camiseta-ignis-flame/3-logo.jpg" alt="" /></div>
        <div className="fit-copy">
          <h2>Lista de espera<span>.</span></h2>
          {ok ? <p role="status">Você está na lista.</p> : (
            <form className="linha" action={entrarNaLista}>
              <input name="email" type="email" required placeholder="seu e-mail" aria-label="seu e-mail" />
              <button className="button primary">me avisa</button>
              {erro && <p role="alert" className="erro">Esse e-mail não parece certo. Confere e manda de novo.</p>}
            </form>
          )}
        </div>
      </section>
    </main>
  )
}
