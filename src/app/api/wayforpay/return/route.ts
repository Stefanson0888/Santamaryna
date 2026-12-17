import { NextRequest, NextResponse } from 'next/server'

// Після оплати WayForPay повертає клієнта сюди (POST). Перекидаємо на сторінку замовлення.
function go(req: NextRequest) {
  const ref = (req.nextUrl.searchParams.get('order') || '').replace(/[^A-Z0-9]/g, '')
  return NextResponse.redirect(new URL(ref ? `/gifts/valentine/order/${ref}` : '/gifts', req.url), 303)
}
export const POST = go
export const GET = go
