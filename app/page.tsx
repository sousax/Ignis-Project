import Link from 'next/link'
import { redirect } from 'next/navigation'
import { pecas, preco } from '@/pecas'
import { email, gravar } from '@/db'

async function entrarNaLista(form: FormData) {
  'use server'
  const e = email(form.get('email'))
  if (!e) return
  await gravar('ignis_waitlist', { email: e }, 'email', 'ignore')
  redirect('/?ok=1#lista')
}

export default async function Home({ searchParams }: { searchParams: Promise<{ ok?: string }> }) {
  const { ok } = await searchParams
  const p = pecas[0]
  return (
    <main>
      <section className="hero">
        <img className="hero-image" src="/pecas/camiseta-ignis-flame/capa.webp" alt="Dois modelos com a camiseta cinza de chamas pretas, de frente e de costas" />
        <div className="hero-content">
          <p className="eyebrow"><b /> {p.drop.toUpperCase()}</p>
          <h1>FOGO<br />LENTO<span>.</span></h1>
          <p>Roupa feita de fogo lento. Poucas peças, um colorway cada.</p>
          <Link className="button primary" href={`/pecas/${p.slug}`}>ver a peça →</Link>
        </div>
      </section>
      <section className="collection">
        <div className="section-head">
          <p className="eyebrow"><b /> DROP 01</p>
          <h2>{p.drop.split(' — ')[1]}<span>.</span></h2>
        </div>
        <div className="product-grid">
          <Link className="product-card" href={`/pecas/${p.slug}`}>
            <div className="product-photo">
              <img src={p.fotos[0].src} alt={p.fotos[0].alt} />
              {p.fotos[1] && <img src={p.fotos[1].src} alt="" />}
            </div>
            <div className="product-meta">
              <div><h3>{p.nome}</h3><p>{p.drop}</p></div>
              <p className="price">{preco(p)}</p>
            </div>
          </Link>
        </div>
      </section>
      <section className="fit" id="lista">
        <div className="fit-image"><img src="/pecas/camiseta-ignis-flame/3-logo.jpg" alt="" /></div>
        <div className="fit-copy">
          <p className="eyebrow"><b /> QUANDO SAIR</p>
          <h2>Lista de espera<span>.</span></h2>
          {ok ? <p role="status">Você está na lista.</p> : (
            <form className="linha" action={entrarNaLista}>
              <input name="email" type="email" required placeholder="seu e-mail" aria-label="seu e-mail" />
              <button className="button primary">me avisa</button>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}
