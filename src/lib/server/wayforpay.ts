import crypto from 'crypto'

// Робота з WayForPay. Ключі беруться зі змінних середовища у Vercel:
//   WAYFORPAY_MERCHANT_ACCOUNT — технічна назва магазину (santamaryna_com)
//   WAYFORPAY_SECRET_KEY       — секретний ключ магазину
//   WAYFORPAY_DOMAIN           — домен магазину (santamaryna.com)

export const wfp = {
  // .trim() прибирає випадкові пробіли й перенесення рядка, скопійовані разом з ключем
  account: (process.env.WAYFORPAY_MERCHANT_ACCOUNT || '').trim(),
  secret: (process.env.WAYFORPAY_SECRET_KEY || '').trim(),
  domain: (process.env.WAYFORPAY_DOMAIN || 'santamaryna.com').trim().replace(/^https?:\/\//, '').replace(/\/+$/, ''),
  // Точний запис домену, як у кабінеті WayForPay (може бути з https://)
  domainRaw: (process.env.WAYFORPAY_DOMAIN || '').trim(),
}

export const siteUrl = () => `https://${wfp.domain}`

export function wfpConfigured() {
  return Boolean(wfp.account && wfp.secret)
}

export function sign(parts: (string | number)[], secret = wfp.secret) {
  return crypto.createHmac('md5', secret).update(parts.join(';'), 'utf8').digest('hex')
}

export function safeEqual(a: string, b: string) {
  const x = Buffer.from(String(a))
  const y = Buffer.from(String(b))
  return x.length === y.length && crypto.timingSafeEqual(x, y)
}

export type WfpStatus = { orderReference: string; amount: number; currency: string; transactionStatus: string; reasonCode?: number | string; authCode?: string; cardPan?: string; merchantSignature?: string; merchantAccount?: string }

// Підпис, який WayForPay ставить на повідомлення про оплату і на CHECK_STATUS
export function statusSignatureValid(s: WfpStatus) {
  const expected = sign([
    s.merchantAccount ?? wfp.account,
    s.orderReference,
    s.amount,
    s.currency,
    s.authCode ?? '',
    s.cardPan ?? '',
    s.transactionStatus,
    s.reasonCode ?? '',
  ])
  return Boolean(s.merchantSignature) && safeEqual(expected, s.merchantSignature!)
}

// Запитати у WayForPay актуальний статус замовлення (на випадок, якщо повідомлення не дійшло)
export let lastCheck: { reason?: string; reasonCode?: string | number; transactionStatus?: string; signatureOk?: boolean } = {}

export async function checkStatus(orderReference: string): Promise<WfpStatus | null> {
  try {
    const res = await fetch('https://api.wayforpay.com/api', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        transactionType: 'CHECK_STATUS',
        merchantAccount: wfp.account,
        orderReference,
        merchantSignature: sign([wfp.account, orderReference]),
        apiVersion: 1,
      }),
      cache: 'no-store',
    })
    const s = (await res.json()) as WfpStatus & { reason?: string }
    lastCheck = { reason: s?.reason, reasonCode: s?.reasonCode, transactionStatus: s?.transactionStatus, signatureOk: s?.merchantSignature ? statusSignatureValid(s) : undefined }
    if (!s?.transactionStatus || !statusSignatureValid(s)) return null
    return s
  } catch (e) {
    lastCheck = { reason: `fetch error: ${(e as Error).message}` }
    return null
  }
}

// Варіанти запису домену магазину. WayForPay може порівнювати merchantDomainName
// буквально з полем «Сайт» у кабінеті, тому пробуємо кілька форм.
export function domainVariants(): string[] {
  const base = wfp.domain.replace(/^www\./, '')
  const list = [wfp.domainRaw, wfp.domain, `https://${base}`, `www.${base}`, `https://www.${base}`, base]
  return Array.from(new Set(list.filter(Boolean)))
}

let workingDomain: string | null = null
export const getWorkingDomain = () => workingDomain
export const setWorkingDomain = (d: string) => {
  workingDomain = d
}
