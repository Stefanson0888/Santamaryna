import { NextRequest, NextResponse } from 'next/server'

// Заявки з сайту надсилаються в Telegram-бота.
// Потрібні змінні середовища у Vercel:
//   TELEGRAM_BOT_TOKEN — токен від @BotFather
//   TELEGRAM_CHAT_ID   — твій Telegram ID (від @userinfobot)

const esc = (s: unknown) =>
  String(s ?? '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]!))

export async function POST(req: NextRequest) {
  try {
    const { name, email, service, message, website } = await req.json()

    // Пастка для ботів: справжні люди це поле не бачать і не заповнюють
    if (website) return NextResponse.json({ ok: true })

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || String(message).length > 3500) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
    }

    const token = process.env.TELEGRAM_BOT_TOKEN
    const chatId = process.env.TELEGRAM_CHAT_ID
    if (!token || !chatId) {
      console.error('Contact form: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set')
      return NextResponse.json({ error: 'Not configured' }, { status: 500 })
    }

    const text =
      `📩 <b>Нова заявка з сайту</b>\n\n` +
      `<b>Ім'я:</b> ${esc(name)}\n` +
      `<b>Email:</b> ${esc(email)}\n` +
      `<b>Послуга:</b> ${esc(service || '—')}\n\n` +
      `${esc(message)}`

    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true }),
    })

    if (!res.ok) {
      console.error('Telegram error', res.status, await res.text())
      return NextResponse.json({ error: 'Send failed' }, { status: 502 })
    }
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
