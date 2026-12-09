import Link from 'next/link'
import { redirect } from 'next/navigation'
import { pecas } from '@/pecas'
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
      <section className="lista" id="lista">
        <h3>Lista de espera</h3>
        {ok ? <p role="status">Pronto, você está na lista.</p> : (
          <form className="linha" action={entrarNaLista}>
            <input name="email" type="email" required placeholder="seu e-mail" aria-label="seu e-mail" />
            <button>avisar</button>
          </form>
        )}
      </section>
    </main>
  )
}
