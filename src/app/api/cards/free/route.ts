import { NextRequest, NextResponse } from 'next/server'
import { clean } from '@/lib/cards'
import { ordersConfigured, saveCardLead } from '@/lib/server/orders'
import { renderCard } from '@/lib/server/renderCard'

export const runtime = 'nodejs'

// Безкоштовна листівка: зберігаємо email (без фото) і віддаємо готову PNG
export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'bad_request' }, { status: 400 })
  }

  const card = clean((body.card ?? {}) as Record<string, unknown>)
  const email = String(body.email ?? '').trim().slice(0, 120)
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: 'bad_email' }, { status: 400 })
  if (!card.to) return NextResponse.json({ error: 'no_name' }, { status: 400 })

  if (ordersConfigured()) {
    await saveCardLead({ email, marketing: body.marketing === true, design: card.design, lang: card.lang }).catch(e =>
      console.error('Card lead: save failed', e),
    )
  }

  return renderCard(card, {
    watermark: false,
    headers: { 'Cache-Control': 'no-store', 'Content-Disposition': 'attachment; filename="santamaryna-valentine.png"' },
  })
}
