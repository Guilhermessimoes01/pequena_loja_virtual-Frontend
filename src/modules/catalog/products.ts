export type Product = {
  id: string
  name: string
  category: string
  price: number
  image: string
  description: string
  featured?: boolean
}

export const products: Product[] = [
  {
    id: 'essencial',
    name: 'Fluxo Essencial',
    category: 'Controle pessoal',
    price: 49,
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=500&q=80',
    description: 'Organize receitas, despesas, metas e categorias em um painel simples.',
  },
  {
    id: 'profissional',
    name: 'Fluxo Profissional',
    category: 'Gestão completa',
    price: 129,
    featured: true,
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=500&q=80',
    description: 'Controle financeiro avançado para empresas pequenas e profissionais.',
  },
]
