import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// Після оплати (або відмови) WayForPay повертає клієнта сюди POST-запитом
// і передає статус та причину. Перекидаємо на сторінку замовлення разом з ними.
async function readBody(req: NextRequest): Promise<{ data: Record<string, unknown>; ct: string; keys: string[] }> {
  const ct = req.headers.get('content-type') || ''
  let data: Record<string, unknown> = {}
  try {
    if (ct.includes('multipart/form-data') || ct.includes('application/x-www-form-urlencoded')) {
      const fd = await req.formData()
      fd.forEach((v, k) => (data[k] = typeof v === 'string' ? v : ''))
    } else {
      const raw = await req.text()
      if (raw) {
        try {
          data = JSON.parse(raw)
        } catch {
          new URLSearchParams(raw).forEach((v, k) => (data[k] = v))
        }
      }
    }
  } catch (e) {
    console.error('WayForPay return: cannot read body', e)
  }
  // Буває, що весь JSON приходить як назва єдиного поля
  const keys = Object.keys(data)
  if (keys.length === 1 && (data[keys[0]] === '' || data[keys[0]] == null)) {
    try {
      data = JSON.parse(keys[0])
    } catch {}
  }
  return { data, ct, keys: Object.keys(data) }
}

async function go(req: NextRequest) {
  const ref = (req.nextUrl.searchParams.get('order') || '').replace(/[^A-Z0-9]/g, '')
  const { data: body, ct, keys } = req.method === 'POST' ? await readBody(req) : { data: {} as Record<string, unknown>, ct: '', keys: [] as string[] }
  console.log('WayForPay return', req.method, ct, ref, JSON.stringify(body).slice(0, 2000))

  const url = new URL(ref ? `/gifts/valentine/order/${ref}` : '/gifts', req.url)
  const pick = (k: string) => String(body[k] ?? '').slice(0, 200)
  if (pick('transactionStatus')) url.searchParams.set('st', pick('transactionStatus'))
  if (pick('reasonCode')) url.searchParams.set('rc', pick('reasonCode'))
  if (pick('reason')) url.searchParams.set('r', pick('reason'))
  // Технічна підказка для діагностики: метод, тип і назви полів (без значень)
  url.searchParams.set('d', `${req.method}|${ct.split(';')[0]}|${keys.join(',').slice(0, 300)}`)
  return NextResponse.redirect(url, 303)
}
export const POST = go
export const GET = go
