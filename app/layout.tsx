import type { Metadata } from 'next'
import Link from 'next/link'
import { Big_Shoulders, Instrument_Sans, JetBrains_Mono } from 'next/font/google'
import { pecas } from '@/pecas'
import { Faixa } from './faixa'
import './globals.css'

// Big Shoulders com opsz: em tamanho grande vira a versão Display do design.
const display = Big_Shoulders({ subsets: ['latin'], axes: ['opsz'], variable: '--f-display' })
const texto = Instrument_Sans({ subsets: ['latin'], variable: '--f-texto' })
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--f-mono' })

export const metadata: Metadata = {
  title: 'Ignis',
  description: 'Roupa feita de fogo lento. Poucas peças, um colorway cada.',
}

const avisos = (drop: string) => [drop.toUpperCase(), 'AINDA NÃO ESTÁ À VENDA', 'ENTRE NA LISTA DE ESPERA']

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const p = pecas[0]
  return (
    <html lang="pt-BR" className={`${display.variable} ${texto.variable} ${mono.variable}`}>
      <body>
        <Faixa itens={avisos(p.drop)} />
        <header className="site-header">
          <nav aria-label="Navegação principal">
            <Link href={`/pecas/${p.slug}`}>Drop 01</Link>
          </nav>
          <Link className="brand" href="/" aria-label="Ignis, início">IGNIS</Link>
          <nav aria-label="Lista de espera">
            <Link href="/#lista">Lista de espera</Link>
          </nav>
        </header>
        {children}
        <footer className="site-footer">
          <div className="rodape-colunas">
            <p>Streetwear · {p.drop}</p>
            <div>
              <span className="mono">LOJA</span>
              <Link href={`/pecas/${p.slug}`}>Drop 01</Link>
              <Link href="/#lista">Lista de espera</Link>
            </div>
          </div>
          <div className="rodape-marca" aria-hidden>IGNIS</div>
        </footer>
      </body>
    </html>
  )
}
