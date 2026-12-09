import Link from 'next/link'
import { redirect } from 'next/navigation'
import { abreEm, parcelas, pecas, preco } from '@/pecas'
import { email, gravar } from '@/db'
import { Contagem } from './contagem'
import { Faixa } from './faixa'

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
  const [capa, frente, costas, logo] = p.fotos
  const slides = [[capa, 'DROP 01'], [frente, 'FRENTE'], [costas, 'COSTAS']] as const
  return (
    <main>
      <section className="hero">
        {slides.map(([f], i) => <img key={f.src} className="slide" style={{ '--i': i } as React.CSSProperties} src={f.src} alt={i ? '' : f.alt} />)}
        <div className="hero-content">
          <div>
            <span className="mono status"><i />{p.drop.toUpperCase()}</span>
            <h1>Roupa feita<br /> de fogo lento.</h1>
            <div className="acoes">
              <Link className="button claro" href={`/pecas/${p.slug}`}>ver a peça →</Link>
              <Link className="button vazado" href="#lista">Lista de espera</Link>
            </div>
          </div>
          <ol className="progresso" aria-hidden>
            {slides.map(([f, l], i) => <li key={f.src} style={{ '--i': i } as React.CSSProperties}><b /><span>0{i + 1} {l}</span></li>)}
          </ol>
        </div>
      </section>

      <section className="drop">
        <div className="drop-titulo">
          <div>
            <span className="mono">O DROP</span>
            <h2>{p.drop}</h2>
          </div>
          <p>Poucas peças, um colorway cada.</p>
        </div>
        <div className="drop-grade">
          <Link className="card" href={`/pecas/${p.slug}`}>
            <div className="card-foto">
              <img src={costas.src} alt="" />
              <img src={frente.src} alt={frente.alt} />
              <span className="tag">LISTA DE ESPERA</span>
            </div>
            <div className="card-meta">
              <div><h3>{p.nome}</h3><span className="colorway"><i />Cinza/Preto</span></div>
              <div><b>{preco(p)}</b><span>{parcelas(p)}</span></div>
            </div>
          </Link>
          <figure><img src={costas.src} alt={costas.alt} /><figcaption className="mono">COSTAS — CHAMAS NO OMBRO E NA BARRA</figcaption></figure>
          <figure><img src={logo.src} alt={logo.alt} /><figcaption className="mono">DETALHE — LOGO</figcaption></figure>
        </div>
      </section>

      <Faixa className="grande" itens={['Fogo lento', 'Drop 01']} />

      <section className="lista" id="lista">
        <div className="lista-foto"><img src={logo.src} alt="" /></div>
        <div className="lista-copy">
          <div>
            <span className="mono">ABRE EM</span>
            <Contagem alvo={abreEm} />
          </div>
          <div>
            <h2>Lista de espera.</h2>
            {ok ? <p role="status" className="confirmado"><i />Você está na lista. A gente avisa quando abrir.</p> : (
              <form className="linha" action={entrarNaLista}>
                <input name="email" type="email" required placeholder="seu e-mail" aria-label="seu e-mail" />
                <button>me avisa</button>
                {erro && <p role="alert" className="erro">Esse e-mail não parece certo. Confere e manda de novo.</p>}
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
