export type PaymentMethod = 'pix' | 'card'

export type PaymentState =
  | { status: 'idle' }
  | { status: 'processing' }
  | { status: 'pending'; id: string; pixCode?: string; simulated: boolean }
  | { status: 'approved'; id: string; simulated: boolean }
  | { status: 'failed'; message: string }
