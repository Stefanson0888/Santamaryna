import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// Після оплати (або відмови) WayForPay повертає клієнта сюди POST-запитом
// і передає статус та причину. Перекидаємо на сторінку замовлення разом з ними.
async function readBody(req: NextRequest): Promise<Record<string, unknown>> {
  const raw = await req.text().catch(() => '')
  if (!raw) return {}
  try {
    return JSON.parse(raw)
  } catch {}
  const params = new URLSearchParams(raw)
  const obj: Record<string, unknown> = {}
  params.forEach((v, k) => (obj[k] = v))
  const keys = Object.keys(obj)
  if (keys.length === 1 && obj[keys[0]] === '') {
    try {
      return JSON.parse(keys[0])
    } catch {}
  }
  return obj
}

async function go(req: NextRequest) {
  const ref = (req.nextUrl.searchParams.get('order') || '').replace(/[^A-Z0-9]/g, '')
  const body = req.method === 'POST' ? await readBody(req) : {}
  console.log('WayForPay return', ref, JSON.stringify(body).slice(0, 2000))

  const url = new URL(ref ? `/gifts/valentine/order/${ref}` : '/gifts', req.url)
  const pick = (k: string) => String(body[k] ?? '').slice(0, 200)
  if (pick('transactionStatus')) url.searchParams.set('st', pick('transactionStatus'))
  if (pick('reasonCode')) url.searchParams.set('rc', pick('reasonCode'))
  if (pick('reason')) url.searchParams.set('r', pick('reason'))
  return NextResponse.redirect(url, 303)
}
export const POST = go
export const GET = go
