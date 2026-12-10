import Link from 'next/link'
import { redirect } from 'next/navigation'
import { abreEm, pecas, preco } from '@/pecas'
import { email, gravar } from '@/db'
import { Contagem, ContagemCurta } from './contagem'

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
  const [capa, , costas, logo, chama] = p.fotos
  return (
    <main>
      <section className="hero">
        <img src={capa.src} alt={capa.alt} />
        <span className="mono status"><i />{p.drop.toUpperCase()}</span>
        <div className="hero-texto">
          <h1><span className="mascara"><span>Vista</span></span><br /> <span className="mascara"><span>o fogo<span className="ponto" aria-hidden /></span></span></h1>
          <p>Poucas peças, nenhuma repetida.</p>
          <div className="acoes">
            <Link className="button claro" href="#pecas">ver peças →</Link>
            <Link className="button vazado" href="#lista">Lista de espera</Link>
          </div>
        </div>
        <div className="mono hero-rodape">
          <span>{p.nome.toUpperCase()} — {preco(p)}</span>
          <span>ABRE EM <b><ContagemCurta alvo={abreEm} /></b></span>
          <a href="#pecas">ROLE ↓</a>
        </div>
      </section>

      <section id="pecas">
        <div className="secao-titulo"><h2>Peças</h2></div>
        <div className="grade">
          {pecas.map(p => {
            // sem foto de capa própria, a frente já é a primeira
            const [frente, costas] = p.fotos.length > 2 ? p.fotos.slice(1) : p.fotos
            if (p.emBreve) return (
              <Link className="card embreve" href="#lista" key={p.slug}>
                <div className="card-foto" style={{ background: p.cor }}><img src={frente.src} alt="" /></div>
                <div className="card-meta"><h3>{p.drop.split(' — ')[1]}</h3><span>Em breve · <span className="avisa">me avisa →</span></span></div>
              </Link>
            )
            return (
              <Link className="card" href={`/pecas/${p.slug}`} key={p.slug}>
                <div className="card-foto">
                  <img src={costas.src} alt="" />
                  <img src={frente.src} alt={frente.alt} />
                  <span className="tag">{p.drop.split(' — ')[0].toUpperCase()}</span>
                </div>
                <div className="card-meta">
                  <h3>{p.nome}</h3>
                  <span><b>{preco(p)}</b></span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="manifesto" id="manifesto">
        <span className="mono">MANIFESTO</span>
        <p>Quem veste, <em>acende.</em></p>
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
            <input name="email" type="email" required pattern="[^\s@]+@[^\s@]+\.[^\s@]+" maxLength={254} placeholder="seu e-mail" aria-label="seu e-mail" />
            <button>me avisa</button>
            {erro && <p role="alert" className="erro">Esse e-mail não parece certo. Confere e manda de novo.</p>}
          </form>
        )}
      </section>
    </main>
  )
}
