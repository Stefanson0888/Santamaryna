import { NextRequest, NextResponse } from 'next/server'
import { getOrder } from '@/lib/server/orders'
import { renderCard } from '@/lib/server/renderCard'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// Чиста листівка без водяного знака — лише для оплачених замовлень
export async function GET(req: NextRequest, { params }: { params: { ref: string } }) {
  const order = await getOrder(params.ref)
  if (!order || order.status !== 'paid') return NextResponse.json({ error: 'not_paid' }, { status: 403 })

  const download = req.nextUrl.searchParams.get('download') === '1'
  return renderCard(order.card, {
    watermark: false,
    headers: {
      'Cache-Control': 'private, max-age=3600',
      ...(download ? { 'Content-Disposition': `attachment; filename="santamaryna-card-${order.orderReference}.png"` } : {}),
    },
  })
}
