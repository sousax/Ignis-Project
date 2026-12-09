// O catálogo é este arquivo (ver "Modelo de peça" no mapa #1). A primeira foto é a capa.
export type Peca = {
  slug: string
  nome: string
  drop: string
  preco: number
  descricao: string
  tamanhos: string[]
  fotos: { src: string; alt: string }[]
}

export const pecas: Peca[] = [
  {
    slug: 'camiseta-ignis-flame',
    nome: 'Camiseta Ignis Flame',
    drop: 'Drop 01 — Cinza/Preto',
    preco: 149,
    descricao:
      'Oversized, algodão, chamas tribais em preto sobre cinza lavado. Uma peça, um colorway. Se você quer, diz qual tamanho e a gente avisa quando sair.',
    tamanhos: ['P', 'M', 'G', 'GG'],
    fotos: [
      { src: '/pecas/camiseta-ignis-flame/1-frente.jpg', alt: 'Camiseta cinza com chamas tribais pretas, frente' },
      { src: '/pecas/camiseta-ignis-flame/2-costas.jpg', alt: 'Costas da camiseta, chamas no ombro e na barra' },
      { src: '/pecas/camiseta-ignis-flame/3-logo.jpg', alt: 'Detalhe da logo Ignis no peito' },
      { src: '/pecas/camiseta-ignis-flame/4-chama.jpg', alt: 'Detalhe da estampa de chama' },
    ],
  },
]

export const preco = (p: Peca) => `R$ ${p.preco}`
