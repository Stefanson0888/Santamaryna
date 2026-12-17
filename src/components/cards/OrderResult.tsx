'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useLang } from '@/lib/lang'
import { CARD_H, CARD_W } from '@/lib/cards'

type St = 'loading' | 'pending' | 'paid' | 'declined' | 'refunded' | 'not_found'

export default function OrderResult({ orderRef, wfp }: { orderRef: string; wfp?: { st?: string; rc?: string; r?: string; d?: string } }) {
  const { lang } = useLang()
  const en = lang === 'en'
  const [status, setStatus] = useState<St>('loading')
  const [tries, setTries] = useState(0)
  const [invoiceUrl, setInvoiceUrl] = useState<string | undefined>()

  useEffect(() => {
    let stop = false
    let n = 0
    async function poll() {
      try {
        const r = await fetch(`/api/cards/order/${orderRef}`, { cache: 'no-store' })
        const j = await r.json()
        if (stop) return
        setStatus(j.status)
        if (j.invoiceUrl) setInvoiceUrl(j.invoiceUrl)
        n++
        setTries(n)
        // Якщо WayForPay одразу повернув відмову — не чекаємо
        const failed = wfp?.st && wfp.st !== 'Approved' && wfp.st !== 'InProcessing' && wfp.st !== 'Pending'
        if (j.status === 'pending' && failed) {
          setStatus('declined')
          return
        }
        if (j.status === 'pending' && n < 200) setTimeout(poll, 3000)
      } catch {
        if (!stop && n < 200) setTimeout(poll, 3000)
      }
    }
    poll()
    // Повернулись на вкладку — одразу перевіряємо ще раз
    const onFocus = () => {
      if (n >= 200) {
        n = 0
        poll()
      }
    }
    window.addEventListener('focus', onFocus)
    return () => {
      stop = true
      window.removeEventListener('focus', onFocus)
    }
  }, [orderRef, wfp?.st])

  const img = `/api/cards/image/${orderRef}`

  return (
    <main className="theme-gifts min-h-screen bg-cream px-5 pb-24 pt-[120px] sm:px-8 lg:px-12 lg:pt-[140px]">
      <div className="mx-auto max-w-xl text-center">
        {status === 'paid' ? (
          <>
            <div className="section-label justify-center">{en ? 'Paid' : 'Оплачено'}</div>
            <h1 className="font-display mb-4 text-[2.4rem] font-light leading-[1.05] text-charcoal">
              {en ? 'Your card is ready' : 'Ваша листівка готова'}
            </h1>
            <p className="mb-8 text-[0.9rem] leading-[1.7] text-mid">
              {en
                ? 'Download it and send it to your loved one. Save this page — the link works for 30 days.'
                : 'Завантажте її та надішліть коханій людині. Збережіть цю сторінку — посилання працює 30 днів.'}
            </p>
            <div className="mx-auto mb-8 w-full max-w-[420px] shadow-[0_24px_60px_rgba(34,26,61,0.18)]" style={{ aspectRatio: `${CARD_W} / ${CARD_H}` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt={en ? 'Your card' : 'Ваша листівка'} className="h-full w-full" />
            </div>
            <a href={`${img}?download=1`} className="inline-flex items-center bg-charcoal px-8 py-4 text-[0.74rem] uppercase tracking-[0.18em] text-warm-white no-underline transition-colors hover:bg-accent">
              {en ? 'Download PNG' : 'Завантажити PNG'}
            </a>
            <p className="mt-6 text-[0.8rem] text-mid">
              {en ? 'On a phone: open the image, then press and hold to save it.' : 'На телефоні: відкрийте картинку, затисніть її пальцем і збережіть.'}
            </p>
          </>
        ) : status === 'declined' ? (
          <>
            <h1 className="font-display mb-4 text-[2.2rem] font-light text-charcoal">{en ? 'Payment didn’t go through' : 'Оплата не пройшла'}</h1>
            <p className="mb-4 text-[0.9rem] leading-[1.7] text-mid">
              {en ? 'No money was charged. You can try again.' : 'Кошти не списано. Можна спробувати ще раз.'}
            </p>
            {(wfp?.r || wfp?.rc || wfp?.st) && (
              <p className="mb-8 text-[0.78rem] text-mid/80">
                WayForPay: {[wfp?.st, wfp?.rc && `(${wfp.rc})`, wfp?.r].filter(Boolean).join(' ')}
              </p>
            )}
            <Link href="/gifts/valentine" className="inline-flex bg-charcoal px-8 py-4 text-[0.74rem] uppercase tracking-[0.18em] text-warm-white no-underline">
              {en ? 'Back to the card' : 'Повернутися до листівки'}
            </Link>
          </>
        ) : status === 'not_found' ? (
          <h1 className="font-display text-[2rem] font-light text-charcoal">{en ? 'Order not found' : 'Замовлення не знайдено'}</h1>
        ) : status === 'refunded' ? (
          <h1 className="font-display text-[2rem] font-light text-charcoal">{en ? 'This order was refunded' : 'Кошти за це замовлення повернуто'}</h1>
        ) : (
          <>
            <div className="mx-auto mb-6 h-10 w-10 animate-spin rounded-full border-2 border-accent/30 border-t-accent" />
            <h1 className="font-display mb-3 text-[2rem] font-light text-charcoal">{en ? 'Waiting for payment…' : 'Очікуємо оплату…'}</h1>
            {invoiceUrl && (
              <div className="mb-6 mt-6">
                <a href={invoiceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex bg-charcoal px-8 py-4 text-[0.74rem] uppercase tracking-[0.18em] text-warm-white no-underline transition-colors hover:bg-accent">
                  {en ? 'Open payment page' : 'Перейти до оплати'}
                </a>
                <p className="mt-3 text-[0.8rem] text-mid">
                  {en ? 'After paying, come back to this page — your card will appear here automatically.' : 'Після оплати поверніться на цю сторінку — листівка з’явиться тут автоматично.'}
                </p>
              </div>
            )}
            <p className="text-[0.9rem] leading-[1.7] text-mid">
              {tries >= 200
                ? en
                  ? 'This is taking longer than usual. Refresh the page in a minute, or write to us.'
                  : 'Це триває довше, ніж зазвичай. Оновіть сторінку за хвилину або напишіть нам.'
                : en
                  ? 'Once paid, confirmation takes a few seconds.'
                  : 'Після оплати підтвердження займає кілька секунд.'}
            </p>
          </>
        )}
        {status !== 'declined' && (wfp?.r || wfp?.rc || wfp?.st) && (
          <p className="mt-8 text-[0.78rem] text-mid/80">
            WayForPay: {[wfp?.st, wfp?.rc && `(${wfp.rc})`, wfp?.r].filter(Boolean).join(' ')}
          </p>
        )}
        {wfp?.d && status !== 'paid' && (
          <p className="mt-6 break-all font-mono text-[0.68rem] text-mid/60">{wfp.d}</p>
        )}
        <p className="mt-10 text-[0.72rem] uppercase tracking-[0.14em] text-mid/70">
          {en ? 'Order' : 'Замовлення'} {orderRef}
        </p>
      </div>
    </main>
  )
}
