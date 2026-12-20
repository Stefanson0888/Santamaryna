import { createClient } from 'next-sanity'
import { CardData } from '@/lib/cards'

// Замовлення зберігаються в Sanity як ПРИВАТНІ документи: id має вигляд «orders.XXXX»,
// а такі документи не видно без ключа. Потрібна змінна у Vercel:
//   SANITY_API_WRITE_TOKEN — ключ Sanity з правами Editor

const writeClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
  perspective: 'raw',
})

export const ordersConfigured = () => Boolean(process.env.SANITY_API_WRITE_TOKEN && process.env.NEXT_PUBLIC_SANITY_PROJECT_ID)

export type OrderStatus = 'pending' | 'paid' | 'declined' | 'refunded'

export type CardOrder = {
  _id: string
  orderReference: string
  status: OrderStatus
  email: string
  amount: number
  currency: string
  card: CardData
  createdAt: string
  paidAt?: string
  invoiceUrl?: string
}

const idFor = (ref: string) => `orders.${ref}`

export function newOrderReference() {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase()
  return `VC${Date.now().toString(36).toUpperCase()}${rand}`
}

export async function createOrder(o: Omit<CardOrder, '_id' | 'createdAt' | 'status'>) {
  const { card, ...rest } = o
  const { photo, ...cardFields } = card
  await writeClient.create({
    _id: idFor(o.orderReference),
    _type: 'cardOrder',
    ...rest,
    status: 'pending',
    createdAt: new Date().toISOString(),
    card: cardFields,
    photo: photo || null,
  })
}

export async function getOrder(ref: string): Promise<CardOrder | null> {
  if (!/^VC[A-Z0-9]{6,30}$/.test(ref)) return null
  let doc: Record<string, any> | undefined
  try {
    doc = await writeClient.getDocument(idFor(ref))
  } catch (e) {
    console.error('Orders: Sanity read failed', e)
    return null
  }
  if (!doc) return null
  return {
    _id: doc._id,
    orderReference: doc.orderReference,
    status: doc.status,
    email: doc.email,
    amount: doc.amount,
    currency: doc.currency,
    card: { ...doc.card, photo: doc.photo || undefined },
    createdAt: doc.createdAt,
    paidAt: doc.paidAt,
    invoiceUrl: doc.invoiceUrl,
  }
}

export async function setOrderStatus(ref: string, status: OrderStatus) {
  const patch: Record<string, unknown> = { status }
  if (status === 'paid') patch.paidAt = new Date().toISOString()
  await writeClient.patch(idFor(ref)).set(patch).commit()
}

export async function setInvoiceUrl(ref: string, invoiceUrl: string) {
  await writeClient.patch(idFor(ref)).set({ invoiceUrl }).commit()
}

// Контакти з безкоштовних листівок. Приватні документи «leads.XXXX» — без ключа їх не видно.
export async function saveCardLead(l: { email: string; marketing: boolean; design: string; lang: string }) {
  const id = `leads.L${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 6).toUpperCase()}`
  await writeClient.create({ _id: id, _type: 'cardLead', ...l, createdAt: new Date().toISOString() })
}
