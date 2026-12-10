'use client'
import { useState } from 'react'

type Foto = { src: string; alt: string }

// Foto grande + miniaturas ao lado; clicar numa miniatura troca a grande.
export function Galeria({ fotos }: { fotos: Foto[] }) {
  const [i, setI] = useState(0)
  return (
    <div className="galeria">
      <img className="principal" key={fotos[i].src} src={fotos[i].src} alt={fotos[i].alt} />
      <div className="miniaturas">
        {fotos.map((f, n) => (
          <button key={f.src} type="button" aria-label={`Ver foto ${n + 1}: ${f.alt}`} aria-current={n === i || undefined} onClick={() => setI(n)}>
            <img src={f.src} alt="" />
          </button>
        ))}
      </div>
    </div>
  )
}
