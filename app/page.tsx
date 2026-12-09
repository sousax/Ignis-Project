import Link from 'next/link'
import { redirect } from 'next/navigation'
import { abreEm, parcelas, pecas, preco } from '@/pecas'
import { email, gravar } from '@/db'
import { Contagem } from './contagem'

async function entrarNaLista(form: FormData) {
  'use server'
  const e = email(form.get('email'))
  // sem JS no cliente: o erro volta pela URL
  if (!e) redirect('/?erro=email#lista')
  await gravar('ignis_waitlist', { email: e }, 'email', 'ignore')
  redirect('/?ok=1#lista')
}

// Vagas da grade até as próximas peças existirem.
const embreve = ['PEÇA 02', 'PEÇA 03', 'PEÇA 04']

export default async function Home({ searchParams }: { searchParams: Promise<{ ok?: string; erro?: string }> }) {
  const { ok, erro } = await searchParams
  const p = pecas[0]
  const [capa, frente, costas, logo, chama] = p.fotos
  return (
    <main>
      <section className="hero">
        <div className="hero-texto">
          <span className="mono">{p.drop.toUpperCase()}</span>
          <h1>Vista<br /> o fogo.</h1>
          <div className="hero-pe">
            <p>Poucas peças, um colorway cada.</p>
            <div className="acoes">
              <Link className="button escuro" href="#pecas">ver peças →</Link>
              <Link className="button vazado" href="#lista">Lista de espera</Link>
            </div>
          </div>
        </div>
        <img src={capa.src} alt={capa.alt} />
      </section>

      <section id="pecas">
        <div className="secao-titulo"><h2>Peças</h2></div>
        <div className="grade">
          <Link className="card" href={`/pecas/${p.slug}`}>
            <div className="card-foto">
              <img src={costas.src} alt="" />
              <img src={frente.src} alt={frente.alt} />
              <span className="tag">DROP 01</span>
            </div>
            <div className="card-meta">
              <h3>{p.nome}</h3>
              <span><b>{preco(p)}</b> · {parcelas(p)}</span>
            </div>
          </Link>
          {embreve.map(n => (
            <div className="card vaga" key={n}>
              <div className="card-foto mono">{n}</div>
              <div className="card-meta"><h3>Em breve</h3><span>—</span></div>
            </div>
          ))}
        </div>
      </section>

      <section className="manifesto" id="manifesto">
        <span className="mono">MANIFESTO</span>
        <p>Roupa feita de fogo lento. Poucas peças, <em>um colorway cada.</em></p>
      </section>

      <section id="lookbook">
        <div className="secao-titulo"><h2>Lookbook</h2></div>
        <div className="lookbook">
          {[chama, logo, costas, capa].map(f => <img key={f.src} src={f.src} alt={f.alt} />)}
        </div>
      </section>

      <section className="lista" id="lista">
        <h2>Lista de espera.</h2>
        <Contagem alvo={abreEm} />
        {ok ? <p role="status" className="confirmado"><i />Você está na lista. A gente avisa quando abrir.</p> : (
          <form className="linha" action={entrarNaLista}>
            <input name="email" type="email" required placeholder="seu e-mail" aria-label="seu e-mail" />
            <button>me avisa</button>
            {erro && <p role="alert" className="erro">Esse e-mail não parece certo. Confere e manda de novo.</p>}
          </form>
        )}
      </section>
    </main>
  )
}
