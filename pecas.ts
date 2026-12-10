// O catálogo é este arquivo (ver "Modelo de peça" no mapa #1). A primeira foto é a capa.
export type Peca = {
  slug: string
  nome: string
  drop: string
  preco: number
  // cor da amostra do colorway na página da peça
  cor: string
  // aparece na home borrada, sem página nem "quero essa"
  emBreve?: true
  descricao: string
  tamanhos: string[]
  fotos: { src: string; alt: string }[]
}

export const pecas: Peca[] = [
  {
    slug: 'camiseta-ignis-flame',
    nome: 'Camiseta Ignis Flame',
    drop: 'Drop Flame — Cinza/Preto',
    preco: 149,
    cor: '#A9A6A0',
    descricao:
      'Oversized, algodão, chamas tribais em preto sobre cinza lavado. Uma peça, um colorway.',
    tamanhos: ['P', 'M', 'G', 'GG'],
    fotos: [
      { src: '/pecas/camiseta-ignis-flame/capa.webp', alt: 'Dois modelos com a camiseta cinza de chamas pretas, de frente e de costas' },
      { src: '/pecas/camiseta-ignis-flame/1-frente.jpg', alt: 'Camiseta cinza com chamas tribais pretas, frente' },
      { src: '/pecas/camiseta-ignis-flame/2-costas.jpg', alt: 'Costas da camiseta, chamas no ombro e na barra' },
      { src: '/pecas/camiseta-ignis-flame/3-logo.jpg', alt: 'Detalhe da logo Ignis no peito' },
      { src: '/pecas/camiseta-ignis-flame/4-chama.jpg', alt: 'Detalhe da estampa de chama' },
    ],
  },
  {
    slug: 'camiseta-ignis-flame-canario',
    emBreve: true,
    nome: 'Camiseta Ignis Flame Canário',
    drop: 'Drop Flame — Canário Brasil',
    preco: 149,
    cor: '#F2C81B',
    descricao: 'Oversized, algodão, chamas tribais em verde e azul sobre amarelo canário. Uma peça, um colorway.',
    tamanhos: ['P', 'M', 'G', 'GG'],
    fotos: [
      { src: '/pecas/camiseta-ignis-flame-canario/1-frente.jpg', alt: 'Camiseta amarela com chamas tribais verdes e azuis, frente' },
      { src: '/pecas/camiseta-ignis-flame-canario/2-costas.jpg', alt: 'Camiseta amarela com chamas tribais verdes e azuis, costas' },
    ],
  },
  {
    slug: 'camiseta-ignis-flame-bordo',
    emBreve: true,
    nome: 'Camiseta Ignis Flame Bordô',
    drop: 'Drop Flame — Bordô/Creme',
    preco: 149,
    cor: '#6B1E24',
    descricao: 'Oversized, algodão, chamas tribais em creme suave sobre bordô. Uma peça, um colorway.',
    tamanhos: ['P', 'M', 'G', 'GG'],
    fotos: [
      { src: '/pecas/camiseta-ignis-flame-bordo/1-frente.jpg', alt: 'Camiseta bordô com chamas tribais creme, frente' },
      { src: '/pecas/camiseta-ignis-flame-bordo/2-costas.jpg', alt: 'Camiseta bordô com chamas tribais creme, costas' },
    ],
  },
  {
    slug: 'camiseta-ignis-flame-marinho',
    emBreve: true,
    nome: 'Camiseta Ignis Flame Marinho',
    drop: 'Drop Flame — Marinho/Azul-gelo',
    preco: 149,
    cor: '#1B2340',
    descricao: 'Oversized, algodão, chamas tribais em azul-gelo sobre marinho profundo. Uma peça, um colorway.',
    tamanhos: ['P', 'M', 'G', 'GG'],
    fotos: [
      { src: '/pecas/camiseta-ignis-flame-marinho/1-frente.jpg', alt: 'Camiseta marinho com chamas tribais azul-gelo, frente' },
      { src: '/pecas/camiseta-ignis-flame-marinho/2-costas.jpg', alt: 'Camiseta marinho com chamas tribais azul-gelo, costas' },
    ],
  },
]

// Peças com página e "quero essa".
export const noAr = pecas.filter(p => !p.emBreve)

const real = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
export const preco = (p: Peca) => real(p.preco)
export const parcelas = (p: Peca) => `ou 3x de ${real(p.preco / 3)} sem juros`

// Quando o drop abre: alimenta as contagens regressivas.
export const abreEm = '2026-12-19T20:00:00-03:00'
