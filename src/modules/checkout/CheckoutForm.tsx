import { useState, type FormEvent } from 'react'
import type { PaymentMethod, PaymentState } from '../payment/types'

export type CheckoutData = {
  name: string
  email: string
  method: PaymentMethod
}

type Props = {
  state: PaymentState
  onSubmit: (data: CheckoutData) => Promise<void>
  onReset: () => void
}

export function CheckoutForm({ state, onSubmit, onReset }: Props) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [method, setMethod] = useState<PaymentMethod>('pix')
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const nextErrors: { name?: string; email?: string } = {}
    if (name.trim().length < 3) nextErrors.name = 'Informe seu nome completo.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Informe um e-mail válido.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) void onSubmit({ name: name.trim(), email: email.trim(), method })
  }

  if (state.status === 'approved') {
    return (
      <div className="payment-result success" role="status">
        <span className="result-icon">✓</span>
        <strong>Pagamento confirmado</strong>
        <p>{state.simulated ? 'Simulação de staging concluída.' : 'Sua compra foi aprovada.'}</p>
        <small>Referência {state.id}</small>
        <button type="button" onClick={onReset}>Fazer nova compra</button>
      </div>
    )
  }

  if (state.status === 'pending') {
    return (
      <div className="payment-result" role="status">
        <span className="result-icon">•••</span>
        <strong>Pagamento iniciado</strong>
        <p>Use o código Pix abaixo para concluir no ambiente de testes.</p>
        {state.pixCode && <code className="pix-code">{state.pixCode}</code>}
        <small>{state.simulated ? 'Resposta simulada — não pode ser paga.' : `Referência ${state.id}`}</small>
        <button type="button" onClick={onReset}>Voltar ao checkout</button>
      </div>
    )
  }

  if (state.status === 'failed') {
    return (
      <div className="payment-result failure" role="alert">
        <span className="result-icon">!</span>
        <strong>Não foi possível pagar</strong>
        <p>{state.message}</p>
        <button type="button" onClick={onReset}>Tentar novamente</button>
      </div>
    )
  }

  return (
    <form className="checkout-form" onSubmit={submit} noValidate>
      <label>
        Nome completo
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Seu nome"
          autoComplete="name"
        />
        {errors.name && <span className="field-error">{errors.name}</span>}
      </label>
      <label>
        E-mail
        <input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="voce@email.com"
          type="email"
          autoComplete="email"
        />
        {errors.email && <span className="field-error">{errors.email}</span>}
      </label>

      <fieldset>
        <legend>Forma de pagamento</legend>
        <div className="payment-options">
          <label className={method === 'pix' ? 'active' : ''}>
            <input type="radio" name="method" checked={method === 'pix'} onChange={() => setMethod('pix')} />
            <span className="pix-icon">P</span>
            <span><strong>Pix</strong><small>Pagamento instantâneo</small></span>
          </label>
          <label className={method === 'card' ? 'active' : ''}>
            <input type="radio" name="method" checked={method === 'card'} onChange={() => setMethod('card')} />
            <span className="card-icon">••</span>
            <span><strong>Cartão</strong><small>Simulação staging</small></span>
          </label>
        </div>
      </fieldset>

      <button className="pay-button" type="submit" disabled={state.status === 'processing'}>
        {state.status === 'processing' ? (
          <><span className="spinner" /> Processando...</>
        ) : (
          <>Pagar agora <span>→</span></>
        )}
      </button>
      <p className="gateway-note">Integração segura com Juntos Se Faz Gateway</p>
    </form>
  )
}
