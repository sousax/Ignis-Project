import Link from 'next/link'
import { pecas } from '@/pecas'

// ainda não grava: "Quero essa e lista de espera gravando" liga ao Supabase
async function entrarNaLista() {
  'use server'
}

export default function Home() {
  const p = pecas[0]
  return (
    <main>
      <section className="capa">
        <img className="logo" src="/ignis-logo.svg" alt="Ignis" />
        <p>Roupa feita de fogo lento. Poucas peças, cada uma num colorway só, e só quando vale a pena.</p>
      </section>
      <Link className="drop" href={`/pecas/${p.slug}`}>
        <img src={p.fotos[0].src} alt={p.fotos[0].alt} />
        <div>
          <small>{p.drop}</small>
          <h2>{p.nome}</h2>
          <span>ver a peça →</span>
        </div>
      </Link>
      <section className="lista">
        <h3>Lista de espera</h3>
        <form className="linha" action={entrarNaLista}>
          <input name="email" type="email" required placeholder="seu e-mail" aria-label="seu e-mail" />
          <button>avisar</button>
        </form>
      </section>
    </main>
  )
}
