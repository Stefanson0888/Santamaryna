import { NextRequest, NextResponse } from 'next/server'
import { CARD_PRICE, clean } from '@/lib/cards'
import { createOrder, newOrderReference, ordersConfigured, setInvoiceUrl } from '@/lib/server/orders'
import { domainVariants, getWorkingDomain, setWorkingDomain, sign, siteUrl, wfp, wfpConfigured } from '@/lib/server/wayforpay'

export const runtime = 'nodejs'

// Створює замовлення і рахунок у WayForPay (CREATE_INVOICE).
// Повертає посилання на сторінку оплати WayForPay.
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

  const buildRequest = (domain: string) => ({
    transactionType: 'CREATE_INVOICE',
    merchantAccount: wfp.account,
    merchantAuthType: 'SimpleSignature',
    merchantDomainName: domain,
    merchantSignature: sign([wfp.account, domain, orderReference, orderDate, amount, currency, productName, 1, amount]),
    apiVersion: 1,
    language: card.lang === 'en' ? 'EN' : 'UA',
    serviceUrl: `${siteUrl()}/api/wayforpay/callback`,
    returnUrl: `${siteUrl()}/api/wayforpay/return?order=${orderReference}`,
    orderReference,
    orderDate,
    amount,
    currency,
    orderTimeout: 86400,
    productName: [productName],
    productPrice: [amount],
    productCount: [1],
    paymentSystems: 'card;applePay;googlePay',
    clientEmail: email,
  })

  // Спершу домен, що вже спрацював; якщо WayForPay відповідає 1118 — пробуємо інші записи
  const known = getWorkingDomain()
  const variants = known ? [known, ...domainVariants().filter(d => d !== known)] : domainVariants()
  const tried: string[] = []
  let invoiceUrl = ''
  let last: { reason?: string | number; reasonCode?: string | number } = {}
  // Для підтримки показуємо запит з основним доменом (перша спроба)
  const firstRequest = buildRequest(variants[0])

  for (const domain of variants) {
    try {
      const res = await fetch('https://api.wayforpay.com/api', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildRequest(domain)),
        cache: 'no-store',
      })
      const j = (await res.json()) as { invoiceUrl?: string; reason?: string | number; reasonCode?: string | number }
      console.log('WayForPay CREATE_INVOICE', orderReference, JSON.stringify(domain), j.reason, j.reasonCode)
      tried.push(`${domain}→${j.reasonCode ?? j.reason}`)
      last = j
      if (typeof j.invoiceUrl === 'string' && j.invoiceUrl.startsWith('https://')) {
        invoiceUrl = j.invoiceUrl
        setWorkingDomain(domain)
        break
      }
      // Пробуємо інший домен лише при «Merchant Restriction»
      if (String(j.reasonCode) !== '1118' && String(j.reason) !== '1118') break
    } catch (e) {
      console.error('WayForPay CREATE_INVOICE failed', e)
      tried.push(`${domain}→fetch error`)
      break
    }
  }

  if (!invoiceUrl) {
    // Технічні дані для підтримки WayForPay: точний запит (без секретного ключа) і відповідь
    const debug = {
      endpoint: 'POST https://api.wayforpay.com/api',
      time: new Date().toISOString(),
      request: firstRequest,
      response: last,
      triedDomains: tried,
    }
    return NextResponse.json({ error: 'wfp', reason: last.reason, reasonCode: last.reasonCode, tried, debug }, { status: 502 })
  }

  await setInvoiceUrl(orderReference, invoiceUrl).catch(e => console.error('Orders: save invoiceUrl failed', e))
  return NextResponse.json({ orderReference, invoiceUrl, domain: getWorkingDomain() })
}
