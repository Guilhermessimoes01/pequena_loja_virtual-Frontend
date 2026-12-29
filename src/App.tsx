import { useMemo, useState } from 'react'
import './App.css'
import { ProductCard } from './modules/catalog/ProductCard'
import { CheckoutForm, type CheckoutData } from './modules/checkout/CheckoutForm'
import { paymentService } from './modules/payment/paymentService'
import type { PaymentState } from './modules/payment/types'
import { products } from './modules/catalog/products'

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
}

function App() {
  const [selectedId, setSelectedId] = useState(products[0].id)
  const [quantity, setQuantity] = useState(1)
  const [payment, setPayment] = useState<PaymentState>({ status: 'idle' })

  const product = products.find((item) => item.id === selectedId) ?? products[0]
  const total = useMemo(() => product.price * quantity, [product.price, quantity])

  const handleCheckout = async (data: CheckoutData) => {
    setPayment({ status: 'processing' })
    try {
      const result = await paymentService.create({
        amount: total,
        currency: 'BRL',
        method: data.method,
        description: `${product.name} x${quantity}`,
        name: data.name,
        email: data.email,
      })
      setPayment(result)
    } catch {
      setPayment({ status: 'failed', message: 'Não foi possível iniciar o pagamento.' })
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <button className="brand" type="button" onClick={() => setPayment({ status: 'idle' })}>
          <span className="brand-mark">F</span>
          <span>Fluxo Financeiro</span>
        </button>
        <div className="secure-label">
          <span className="secure-dot" />
          Ambiente seguro
        </div>
      </header>

      <section className="checkout-layout">
        <div className="catalog-column">
          <div className="step-heading">
            <span>01</span>
            <div>
              <p>Escolha sua assinatura</p>
              <h1>Organize suas finanças</h1>
            </div>
          </div>
          <div className="product-grid">
            {products.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                selected={item.id === selectedId}
                onSelect={() => {
                  setSelectedId(item.id)
                  setPayment({ status: 'idle' })
                }}
              />
            ))}
          </div>
        </div>

        <aside className="checkout-panel">
          <div className="step-heading compact">
            <span>02</span>
            <div>
              <p>Finalizar compra</p>
              <h2>Pagamento</h2>
            </div>
          </div>

          <div className="order-summary">
            <img src={product.image} alt="" />
            <div>
              <strong>{product.name}</strong>
              <span>{quantity} unidade{quantity > 1 ? 's' : ''}</span>
            </div>
            <button
              type="button"
              className="quantity-button"
              onClick={() => setQuantity((current) => current === 1 ? 2 : 1)}
              aria-label="Alternar quantidade"
            >
              {quantity}
            </button>
          </div>

          <CheckoutForm
            state={payment}
            onSubmit={handleCheckout}
            onReset={() => setPayment({ status: 'idle' })}
          />

          <div className="total-row">
            <span>Total</span>
            <strong>{formatCurrency(total)}</strong>
          </div>
        </aside>
      </section>
    </main>
  )
}

export default App
