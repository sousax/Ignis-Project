import type { Metadata } from 'next'
import Link from 'next/link'
import { Anton, Archivo } from 'next/font/google'
import localFont from 'next/font/local'
import { pecas } from '@/pecas'
import './globals.css'

// Títulos: DejaVu Sans Condensed Bold (licença livre), recortada para latim.
const display = localFont({ src: './fonts/dejavu-condensed-bold.woff2', weight: '700', variable: '--f-display' })
const texto = Archivo({ subsets: ['latin'], variable: '--f-texto' })
const marca = Anton({ subsets: ['latin'], weight: '400', variable: '--f-marca' })

export const metadata: Metadata = {
  title: 'Ignis',
  description: 'Roupa feita de fogo lento. Poucas peças, um colorway cada.',
}

const Marca = () => (
  <Link className="brand" href="/" aria-label="Ignis, início">
    <img src="/ignis-logo.svg" alt="" width="25" height="37" /> IGNIS
  </Link>
)

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const p = pecas[0]
  return (
    <html lang="pt-BR" className={`${display.variable} ${marca.variable} ${texto.variable}`}>
      <body>
        <div className="topline"><span>{p.drop.toUpperCase()}</span><i /><span>AINDA NÃO ESTÁ À VENDA</span></div>
        <header className="site-header">
          <Marca />
          <nav aria-label="Navegação principal">
            <Link href={`/pecas/${p.slug}`}>Drop 01</Link>
            <Link href="/#lista">Lista de espera</Link>
          </nav>
        </header>
        {children}
        <footer className="site-footer">
          <div><Marca /><p>Streetwear · {p.drop}</p></div>
          <nav aria-label="Rodapé">
            <Link href={`/pecas/${p.slug}`}>Drop 01</Link>
            <Link href="/#lista">Lista de espera</Link>
          </nav>
        </footer>
      </body>
    </html>
  )
}
