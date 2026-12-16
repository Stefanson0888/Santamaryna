import { NextRequest, NextResponse } from 'next/server'
import { getOrder, setOrderStatus } from '@/lib/server/orders'
import { notifyPaid } from '@/lib/server/notifyPaid'
import { WfpStatus, sign, statusSignatureValid } from '@/lib/server/wayforpay'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// WayForPay надсилає сюди результат оплати (serviceUrl)
export async function POST(req: NextRequest) {
  const raw = await req.text()
  let s: WfpStatus | null = null
  try {
    s = JSON.parse(raw)
  } catch {
    // інколи тіло приходить як form-urlencoded, де весь JSON — це ключ
    try {
      const first = Array.from(new URLSearchParams(raw).keys())[0]
      s = first ? JSON.parse(first) : null
    } catch {
      s = null
    }
  }

  if (!s?.orderReference || !statusSignatureValid(s)) {
    console.error('WayForPay callback: bad signature or body')
    return NextResponse.json({ error: 'bad_signature' }, { status: 400 })
  }

  const order = await getOrder(s.orderReference)
  if (order && Number(s.amount) === order.amount && s.currency === order.currency) {
    if (s.transactionStatus === 'Approved' && order.status !== 'paid') {
      await setOrderStatus(order.orderReference, 'paid')
      await notifyPaid(order)
    } else if ((s.transactionStatus === 'Declined' || s.transactionStatus === 'Expired') && order.status === 'pending') {
      await setOrderStatus(order.orderReference, 'declined')
    } else if (s.transactionStatus === 'Refunded') {
      await setOrderStatus(order.orderReference, 'refunded')
    }
  }

  const time = Math.floor(Date.now() / 1000)
  return NextResponse.json({
    orderReference: s.orderReference,
    status: 'accept',
    time,
    signature: sign([s.orderReference, 'accept', time]),
  })
}
