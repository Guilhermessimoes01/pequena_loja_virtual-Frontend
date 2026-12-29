import type { Product } from './products'

type Props = {
  product: Product
  selected: boolean
  onSelect: () => void
}

export function ProductCard({ product, selected, onSelect }: Props) {
  return (
    <button
      type="button"
      className={`product-card ${selected ? 'selected' : ''}`}
      onClick={onSelect}
      aria-pressed={selected}
    >
      {product.featured && <span className="popular-badge">Mais popular</span>}
      <img src={product.image} alt="" />
      <div className="product-meta">
        <span>{product.category}</span>
        <strong>{product.name}</strong>
        <p>{product.description}</p>
        <b>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}</b>
      </div>
      <span className="radio" aria-hidden="true">
        {selected && <span />}
      </span>
    </button>
  )
}
