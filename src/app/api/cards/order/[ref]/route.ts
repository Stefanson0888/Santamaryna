import { NextRequest, NextResponse } from 'next/server'
import { getOrder, setOrderStatus } from '@/lib/server/orders'
import { checkStatus, lastCheck } from '@/lib/server/wayforpay'
import { notifyPaid } from '@/lib/server/notifyPaid'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// Статус замовлення для сторінки результату. Якщо ще «pending» —
// перепитуємо WayForPay напряму (на випадок, якщо повідомлення про оплату затрималось).
export async function GET(_req: NextRequest, { params }: { params: { ref: string } }) {
  const order = await getOrder(params.ref)
  if (!order) return NextResponse.json({ status: 'not_found' }, { status: 404 })

  let status = order.status
  let wfp: typeof lastCheck | undefined
  if (status === 'pending') {
    const s = await checkStatus(order.orderReference)
    wfp = { ...lastCheck }
    if (s && Number(s.amount) === order.amount && s.currency === order.currency) {
      if (s.transactionStatus === 'Approved') {
        await setOrderStatus(order.orderReference, 'paid')
        await notifyPaid(order)
        status = 'paid'
      } else if (s.transactionStatus === 'Declined' || s.transactionStatus === 'Expired') {
        await setOrderStatus(order.orderReference, 'declined')
        status = 'declined'
      }
    }
  }

  return NextResponse.json({ status, lang: order.card.lang, wfp, invoiceUrl: status === 'pending' ? order.invoiceUrl : undefined })
}
