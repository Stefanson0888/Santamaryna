import { NextRequest, NextResponse } from 'next/server'

// Листи надсилаються через Resend (resend.com).
// Потрібні змінні середовища у Vercel:
//   RESEND_API_KEY — ключ з resend.com
//   CONTACT_EMAIL  — куди приходять заявки (напр. hello@santamaryna.com)
//   CONTACT_FROM   — від кого (необов'язково; за замовчуванням тестова адреса Resend)

const esc = (s: string) =>
  String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!))

export async function POST(req: NextRequest) {
  try {
    const { name, email, service, message, website } = await req.json()

    // Пастка для ботів: справжні люди це поле не бачать і не заповнюють
    if (website) return NextResponse.json({ ok: true })

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || String(message).length > 5000) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
    }

    const key = process.env.RESEND_API_KEY
    const to = process.env.CONTACT_EMAIL
    if (!key || !to) {
      console.error('Contact form: RESEND_API_KEY or CONTACT_EMAIL is not set', { name, email, service })
      return NextResponse.json({ error: 'Email is not configured' }, { status: 500 })
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || 'SantaMaryna <onboarding@resend.dev>',
        to,
        reply_to: email,
        subject: `Нова заявка з сайту: ${name} — ${service || 'без послуги'}`,
        html: `<p><b>Ім'я:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Послуга:</b> ${esc(service || '-')}</p><p>${esc(message).replace(/\n/g, '<br>')}</p>`,
      }),
    })

    if (!res.ok) {
      console.error('Resend error', res.status, await res.text())
      return NextResponse.json({ error: 'Send failed' }, { status: 502 })
    }
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
