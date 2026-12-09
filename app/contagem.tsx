'use client'
import { useEffect, useState } from 'react'

const pad = (n: number) => String(n).padStart(2, '0')

// No servidor não há "agora" estável: renderiza traços e o relógio assume no cliente.
function partes(alvo: string, agora: number | null) {
  if (agora === null) return ['--', '--', '--', '--']
  const s = Math.max(0, Math.floor((new Date(alvo).getTime() - agora) / 1000))
  return [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60].map(pad)
}

function useAgora() {
  const [agora, setAgora] = useState<number | null>(null)
  useEffect(() => {
    setAgora(Date.now())
    const iv = setInterval(() => setAgora(Date.now()), 1000)
    return () => clearInterval(iv)
  }, [])
  return agora
}

export function Contagem({ alvo }: { alvo: string }) {
  const v = partes(alvo, useAgora())
  return (
    <div className="contagem" role="timer" aria-label="Tempo até o drop abrir">
      {['DIAS', 'HORAS', 'MIN', 'SEG'].map((l, i) => <div key={l}><b>{v[i]}</b><span>{l}</span></div>)}
    </div>
  )
}

export function ContagemCurta({ alvo }: { alvo: string }) {
  const [d, h, m, s] = partes(alvo, useAgora())
  return <span role="timer">{`${d}D ${h}:${m}:${s}`}</span>
}
