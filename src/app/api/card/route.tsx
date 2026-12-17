import { NextRequest } from 'next/server'
import { clean } from '@/lib/cards'
import { renderCard } from '@/lib/server/renderCard'

export const runtime = 'nodejs'

// Перегляд листівки — завжди з водяним знаком.
// Чиста картинка віддається лише для оплачених замовлень: /api/cards/image/[ref]
export async function POST(req: NextRequest) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return new Response('Bad request', { status: 400 })
  }
  return renderCard(clean((body ?? {}) as Record<string, unknown>), { watermark: true })
}
