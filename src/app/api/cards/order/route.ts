import { NextRequest, NextResponse } from 'next/server'
import { CARD_PRICE, clean } from '@/lib/cards'
import { createOrder, newOrderReference, ordersConfigured } from '@/lib/server/orders'
import { WFP_TEST, sign, siteUrl, wfp, wfpConfigured } from '@/lib/server/wayforpay'

export const runtime = 'nodejs'

// Створює замовлення і повертає поля форми оплати WayForPay
export async function POST(req: NextRequest) {
  if (!wfpConfigured() || !ordersConfigured()) {
    console.error('Card order: WayForPay or Sanity write token is not configured')
    return NextResponse.json({ error: 'not_configured' }, { status: 503 })
  }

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

  const orderReference = newOrderReference()
  const amount = CARD_PRICE.uah
  const currency = 'UAH'
  // Без апострофів та інших спецсимволів — вони можуть ламати підпис WayForPay
  const productName = card.lang === 'en' ? 'Personalized Valentine card' : 'Персональна листівка до Дня закоханих'
  const orderDate = Math.floor(Date.now() / 1000)

  try {
    await createOrder({ orderReference, email, amount, currency, card })
  } catch (e) {
    console.error('Card order: Sanity create failed', e)
    return NextResponse.json({ error: 'storage' }, { status: 500 })
  }

  // Діагностичні режими (?wfp=test | ?wfp=bare на сторінці листівки):
  //   test — публічний тестовий магазин WayForPay, щоб перевірити наш код
  //   bare — твій магазин, лише обов'язкові поля, без повернення на сайт
  const mode = body.mode === 'test' || body.mode === 'bare' ? body.mode : 'normal'
  const m = mode === 'test' ? WFP_TEST : { account: wfp.account, secret: wfp.secret, domain: wfp.domain }

  const fields: Record<string, string | number> = {
    merchantAccount: m.account,
    merchantDomainName: m.domain,
    merchantTransactionSecureType: 'AUTO',
    orderReference,
    orderDate,
    amount,
    currency,
    'productName[]': productName,
    'productCount[]': 1,
    'productPrice[]': amount,
  }
  if (mode === 'normal') {
    Object.assign(fields, {
      merchantAuthType: 'SimpleSignature',
      clientEmail: email,
      language: card.lang === 'en' ? 'EN' : 'UA',
      returnUrl: `${siteUrl()}/api/wayforpay/return?order=${orderReference}`,
      serviceUrl: `${siteUrl()}/api/wayforpay/callback`,
    })
  }
  fields.merchantSignature = sign([m.account, m.domain, orderReference, orderDate, amount, currency, productName, 1, amount], m.secret)
  console.log('WayForPay purchase', mode, orderReference)

  return NextResponse.json({ action: 'https://secure.wayforpay.com/pay', fields, orderReference })
}
