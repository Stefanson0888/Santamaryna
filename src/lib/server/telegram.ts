// Повідомлення тобі в Telegram (бот santamaryna_leads_bot)

export const escHtml = (s: unknown) =>
  String(s ?? '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]!))

export async function notifyTelegram(html: string): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID
  if (!token || !chatId) {
    console.error('Telegram: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set')
    return false
  }
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: html, parse_mode: 'HTML', disable_web_page_preview: true }),
    })
    if (!res.ok) console.error('Telegram error', res.status, await res.text())
    return res.ok
  } catch (e) {
    console.error('Telegram error', e)
    return false
  }
}
