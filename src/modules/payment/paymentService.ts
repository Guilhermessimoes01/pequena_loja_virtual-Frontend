import type { PaymentMethod, PaymentState } from './types'

type CreatePayment = {
  amount: number
  currency: 'BRL'
  method: PaymentMethod
  description: string
  name: string
  email: string
}

const baseUrl = import.meta.env.VITE_GATEWAY_BASE_URL ?? 'https://www.juntosefaz.com.br/gateway/api/v1'
const token = import.meta.env.VITE_GATEWAY_STAGING_TOKEN as string | undefined

async function create(payload: CreatePayment): Promise<PaymentState> {
  if (!token) {
    await new Promise((resolve) => window.setTimeout(resolve, 900))
    return {
      status: 'approved',
      id: `demo_${crypto.randomUUID().slice(0, 12)}`,
      simulated: true,
    }
  }

  const response = await fetch(`${baseUrl}/payments`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      amount: payload.amount,
      currency: payload.currency,
      method: payload.method,
      description: payload.description,
      name: payload.name,
      email: payload.email,
    }),
  })

  if (!response.ok) {
    const body = await response.json().catch(() => null) as { error?: string; message?: string } | null
    throw new Error(body?.error ?? body?.message ?? 'Falha na gateway')
  }

  const body = await response.json() as {
    id: string
    status: 'pending' | 'approved' | 'declined' | 'failed'
    pix_code?: string
    simulated?: boolean
  }

  if (body.status === 'approved') {
    return { status: 'approved', id: body.id, simulated: Boolean(body.simulated) }
  }
  if (body.status === 'pending') {
    return {
      status: 'pending',
      id: body.id,
      pixCode: body.pix_code,
      simulated: Boolean(body.simulated),
    }
  }
  return { status: 'failed', message: 'Pagamento recusado pela gateway.' }
}

export const paymentService = { create }
