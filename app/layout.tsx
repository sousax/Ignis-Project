import type { Metadata } from 'next'
import Link from 'next/link'
import { Big_Shoulders, Instrument_Sans, JetBrains_Mono } from 'next/font/google'
import { abreEm, pecas } from '@/pecas'
import { ContagemCurta } from './contagem'
import './globals.css'

// Big Shoulders com opsz: em tamanho grande vira a versão Display do design.
const display = Big_Shoulders({ subsets: ['latin'], axes: ['opsz'], variable: '--f-display' })
const texto = Instrument_Sans({ subsets: ['latin'], variable: '--f-texto' })
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--f-mono' })

export const metadata: Metadata = {
  title: 'Ignis',
  description: 'Roupa feita de fogo lento. Poucas peças, um colorway cada.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const p = pecas[0]
  return (
    <html lang="pt-BR" className={`${display.variable} ${texto.variable} ${mono.variable}`}>
      <body>
        <div className="aviso"><i />{p.drop.split(' — ')[0].toUpperCase()} ABRE EM <ContagemCurta alvo={abreEm} /></div>
        <header className="site-header">
          <nav aria-label="Navegação principal">
            <Link href="/#pecas">Peças</Link>
            <Link href="/#lookbook">Lookbook</Link>
            <Link href="/#manifesto">Sobre</Link>
          </nav>
          <Link className="brand" href="/" aria-label="Ignis, início">IGNIS</Link>
          <nav aria-label="Lista de espera">
            <Link href="/#lista">Lista de espera</Link>
          </nav>
        </header>
        {children}
        <footer className="site-footer">
          <Link className="brand" href="/">IGNIS</Link>
          <div>
            <span className="mono">LOJA</span>
            <Link href="/#pecas">Peças</Link>
            <Link href="/#lookbook">Lookbook</Link>
            <Link href="/#lista">Lista de espera</Link>
          </div>
          <div>
            <span className="mono">SOCIAL</span>
            <a href="https://instagram.com/igniswear">Instagram</a>
          </div>
        </footer>
      </body>
    </html>
  )
}
