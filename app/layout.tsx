import type { Metadata } from 'next'
import Link from 'next/link'
import { Archivo, Libre_Caslon_Display } from 'next/font/google'
import { pecas } from '@/pecas'
import './globals.css'

const archivo = Archivo({ subsets: ['latin'], variable: '--f-texto' })
const caslon = Libre_Caslon_Display({ subsets: ['latin'], weight: '400', variable: '--f-titulo' })

export const metadata: Metadata = {
  title: 'Ignis',
  description: 'Roupa feita de fogo lento. Poucas peças, cada uma num colorway só.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${caslon.variable}`}>
      <body>
        <nav className="nav">
          <Link href="/">Ignis</Link>
          <img className="logo" src="/ignis-logo.svg" alt="" />
          <Link href={`/pecas/${pecas[0].slug}`}>Drop 01</Link>
        </nav>
        {children}
      </body>
    </html>
  )
}
