import { NextRequest, NextResponse } from 'next/server'
import { escHtml, notifyTelegram } from '@/lib/server/telegram'

export const runtime = 'nodejs'

// Заявка на пілот корпоративних привітань → повідомлення в Telegram
export async function POST(req: NextRequest) {
  let b: Record<string, unknown>
  try {
    b = await req.json()
  } catch {
    return NextResponse.json({ error: 'bad_request' }, { status: 400 })
  }
  if (b.website) return NextResponse.json({ ok: true }) // пастка для ботів
  const f = (k: string, n: number) => String(b[k] ?? '').trim().slice(0, n)
  const company = f('company', 120)
  const name = f('name', 80)
  const contact = f('contact', 120)
  if (!company || !name || !contact) return NextResponse.json({ error: 'missing' }, { status: 400 })

  const ok = await notifyTelegram(
    `🏢 <b>Заявка на пілот: корпоративні привітання</b>\n\n` +
      `<b>Компанія:</b> ${escHtml(company)}\n` +
      `<b>Контактна особа:</b> ${escHtml(name)}\n` +
      `<b>Контакт:</b> ${escHtml(contact)}\n` +
      `<b>Співробітників:</b> ${escHtml(f('size', 20) || '—')}\n` +
      `<b>Рівень:</b> ${escHtml(f('tier', 40) || '—')}\n\n` +
      `${escHtml(f('message', 1500))}`,
  )
  return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: 'send' }, { status: 502 })
}
