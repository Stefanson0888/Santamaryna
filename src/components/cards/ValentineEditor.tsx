'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useLang } from '@/lib/lang'
import CardArt from './CardArt'
import { CARD_H, CARD_PRICE, CARD_W, CardDesign, DESIGNS, LIMITS, WISHES, clean } from '@/lib/cards'

// Зменшує фото в браузері, щоб воно швидко передавалось і не важило мегабайти
function shrinkPhoto(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const url = URL.createObjectURL(file)
    img.onload = () => {
      const max = 900
      const k = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.round(img.width * k)
      c.height = Math.round(img.height * k)
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
      URL.revokeObjectURL(url)
      resolve(c.toDataURL('image/jpeg', 0.85))
    }
    img.onerror = () => reject(new Error('bad image'))
    img.src = url
  })
}

export default function ValentineEditor() {
  const { lang } = useLang()
  const en = lang === 'en'

  const [design, setDesign] = useState<CardDesign>('rose')
  const [to, setTo] = useState('')
  const [from, setFrom] = useState('')
  const [wishIdx, setWishIdx] = useState<number>(0) // -1 = свій текст
  const [customWish, setCustomWish] = useState('')
  const [photo, setPhoto] = useState<string | undefined>()
  const [photoError, setPhotoError] = useState('')
  const [email, setEmail] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const [debug, setDebug] = useState('')
  const [copied, setCopied] = useState(false)

  const wish = wishIdx === -1 ? customWish : WISHES[lang][wishIdx]
  const data = clean({ design, lang, to, from, wish, photo })

  // Масштаб перегляду під ширину контейнера
  const boxRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.3)
  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setScale(el.clientWidth / CARD_W))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Якщо клієнт натиснув «Назад» на сторінці WayForPay, браузер може показати
  // збережену копію редактора — тоді перезавантажуємо, щоб відкрилась сторінка замовлення
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted && window.location.pathname.startsWith('/gifts/valentine/order/')) window.location.reload()
    }
    window.addEventListener('pageshow', onShow)
    return () => window.removeEventListener('pageshow', onShow)
  }, [])

  async function pay() {
    setErr('')
    if (!data.to) {
      setErr(en ? 'Enter a name for the card' : 'Впишіть звертання для листівки')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErr(en ? 'Enter a valid email — we’ll send the receipt there' : 'Впишіть коректний email — туди прийде чек')
      return
    }
    if (design === 'photo' && !photo) {
      setErr(en ? 'Upload a photo or choose another design' : 'Завантажте фото або оберіть інший дизайн')
      return
    }
    setBusy(true)
    try {
      const r = await fetch('/api/cards/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ card: data, email: email.trim() }),
      })
      const j = await r.json()
      if (!r.ok && j.debug) setDebug(JSON.stringify(j.debug, null, 2))
      if (!r.ok) throw new Error(j.error === 'wfp' && j.reason ? `wfp:${j.reasonCode ?? ''} ${j.reason}${j.tried ? ' · ' + j.tried.join(' | ') : ''}` : j.error || 'error')
      // Сторінку замовлення «підкладаємо» під кнопку «Назад»,
      // а потім ведемо клієнта на сторінку оплати WayForPay
      window.history.replaceState(null, '', `/gifts/valentine/order/${j.orderReference}`)
      window.location.href = j.invoiceUrl
    } catch (e) {
      setBusy(false)
      setErr(
        (e as Error).message === 'not_configured'
          ? en
            ? 'Online payment is launching very soon. Meanwhile, write to us and we’ll make your card by hand.'
            : 'Онлайн-оплата запрацює зовсім скоро. А поки напишіть нам — зробимо листівку вручну.'
          : (en
              ? 'Something went wrong. Please try again or write to us.'
              : 'Щось пішло не так. Спробуйте ще раз або напишіть нам.') +
              ((e as Error).message.startsWith('wfp:') ? ` (WayForPay: ${(e as Error).message.slice(4)})` : ''),
      )
    }
  }

  async function onPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setPhotoError('')
    if (!file.type.startsWith('image/')) {
      setPhotoError(en ? 'Choose an image file' : 'Оберіть файл зображення')
      return
    }
    try {
      setPhoto(await shrinkPhoto(file))
    } catch {
      setPhotoError(en ? "Couldn't read this photo. Try another one." : 'Не вдалося прочитати фото. Спробуйте інше.')
    }
  }

  const label = 'mb-2 block text-[0.68rem] uppercase tracking-[0.16em] text-mid'
  const input = 'w-full border border-black/[0.1] bg-warm-white px-4 py-3 text-[0.92rem] text-charcoal outline-none transition-colors focus:border-accent'

  return (
    <main className="theme-gifts bg-cream px-5 pb-24 pt-[120px] sm:px-8 lg:px-12 lg:pt-[140px]">
      <Link href="/gifts" className="mb-6 inline-block text-[0.72rem] uppercase tracking-[0.16em] text-mid no-underline">
        ← {en ? 'All gifts' : 'Усі подарунки'}
      </Link>
      <h1 className="font-display mb-3 text-[2.4rem] font-light leading-[1.05] text-charcoal sm:text-[3.2rem]">
        {en ? (
          <>Valentine&apos;s <em className="text-accent not-italic">card</em></>
        ) : (
          <>Листівка до Дня <em className="text-accent not-italic">закоханих</em></>
        )}
      </h1>
      <p className="mb-10 max-w-xl text-[0.92rem] leading-[1.8] text-mid">
        {en
          ? 'Pick a design, write a name and a wish — see your card instantly. After payment you get a high-quality image without the watermark.'
          : 'Оберіть дизайн, впишіть ім’я та побажання — і одразу побачите свою листівку. Після оплати отримаєте якісну картинку без водяного знака.'}
      </p>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-14">
        {/* Форма */}
        <div className="order-2 flex flex-col gap-7 lg:order-1">
          <div>
            <span className={label}>{en ? 'Design' : 'Дизайн'}</span>
            <div className="grid grid-cols-3 gap-2">
              {DESIGNS.map(d => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDesign(d.id)}
                  className={`border px-3 py-3 text-[0.8rem] transition-colors ${design === d.id ? 'border-accent bg-accent text-warm-white' : 'border-black/[0.1] bg-warm-white text-charcoal hover:border-accent'}`}
                >
                  {en ? d.en : d.ua}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className={label} htmlFor="to">{en ? 'Who is it for (as you address them)' : 'Звертання (як звертаєтесь)'}</label>
            <input id="to" className={input} value={to} maxLength={LIMITS.to} onChange={e => setTo(e.target.value)} placeholder={en ? 'Emma' : 'Олю'} />
            <p className="mt-1.5 text-[0.75rem] text-mid">
              {en ? 'Exactly as it should appear on the card.' : 'Саме так, як буде на листівці: «Олю», «Андрію», «Кохана».'}
            </p>
          </div>

          <div>
            <span className={label}>{en ? 'Wish' : 'Побажання'}</span>
            <div className="flex flex-col gap-2">
              {WISHES[lang].map((w, i) => (
                <label key={i} className={`flex cursor-pointer gap-3 border px-4 py-3 text-[0.86rem] leading-[1.5] transition-colors ${wishIdx === i ? 'border-accent bg-accent-light/40' : 'border-black/[0.08] bg-warm-white'}`}>
                  <input type="radio" name="wish" checked={wishIdx === i} onChange={() => setWishIdx(i)} className="mt-1 accent-[rgb(var(--accent))]" />
                  {w}
                </label>
              ))}
              <label className={`flex cursor-pointer gap-3 border px-4 py-3 text-[0.86rem] transition-colors ${wishIdx === -1 ? 'border-accent bg-accent-light/40' : 'border-black/[0.08] bg-warm-white'}`}>
                <input type="radio" name="wish" checked={wishIdx === -1} onChange={() => setWishIdx(-1)} className="mt-1 accent-[rgb(var(--accent))]" />
                {en ? 'Write my own' : 'Напишу своє'}
              </label>
              {wishIdx === -1 && (
                <div>
                  <textarea className={`${input} min-h-[96px] resize-none`} value={customWish} maxLength={LIMITS.wish} onChange={e => setCustomWish(e.target.value)} placeholder={en ? 'Your words…' : 'Ваші слова…'} />
                  <p className="mt-1 text-right text-[0.72rem] text-mid">{customWish.length}/{LIMITS.wish}</p>
                </div>
              )}
            </div>
          </div>

          <div>
            <label className={label} htmlFor="from">{en ? 'Signature (optional)' : 'Підпис (необов’язково)'}</label>
            <input id="from" className={input} value={from} maxLength={LIMITS.from} onChange={e => setFrom(e.target.value)} placeholder={en ? 'Yours, Alex' : 'Твій Андрій'} />
          </div>

          {design === 'photo' && (
            <div>
              <span className={label}>{en ? 'Photo' : 'Фото'}</span>
              <label className="flex cursor-pointer items-center justify-center border border-dashed border-accent/60 bg-warm-white px-4 py-5 text-[0.84rem] text-accent">
                <input type="file" accept="image/*" className="hidden" onChange={onPhoto} />
                {photo ? (en ? 'Change photo' : 'Змінити фото') : en ? 'Upload a photo' : 'Завантажити фото'}
              </label>
              {photoError && <p className="mt-1.5 text-[0.78rem] text-red-600">{photoError}</p>}
              <p className="mt-1.5 text-[0.75rem] text-mid">
                {en ? 'Photos are deleted 30 days after the order.' : 'Фото видаляються через 30 днів після замовлення.'}
              </p>
            </div>
          )}

          <div className="border-t border-black/[0.08] pt-7">
            <label className={label} htmlFor="email">{en ? 'Your email (for the receipt)' : 'Ваш email (для чека)'}</label>
            <input id="email" type="email" className={`${input} mb-4`} value={email} onChange={e => setEmail(e.target.value)} placeholder="name@gmail.com" />
            <button
              type="button"
              onClick={pay}
              disabled={busy}
              className="w-full bg-charcoal px-7 py-4 text-[0.74rem] uppercase tracking-[0.18em] text-warm-white transition-colors hover:bg-accent disabled:opacity-60"
            >
              {busy ? (en ? 'Opening payment…' : 'Відкриваємо оплату…') : en ? `Pay ${CARD_PRICE.uah} UAH` : `Оплатити ${CARD_PRICE.uah} ₴`}
            </button>
            {err && debug && (
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(debug)
                    setCopied(true)
                  } catch {
                    setCopied(false)
                  }
                }}
                className="mt-3 border border-black/[0.15] bg-warm-white px-4 py-2 text-[0.72rem] uppercase tracking-[0.12em] text-charcoal"
              >
                {copied ? (en ? 'Copied ✓' : 'Скопійовано ✓') : en ? 'Copy technical details' : 'Скопіювати технічні дані'}
              </button>
            )}
            {err && <p className="mt-3 text-[0.84rem] leading-[1.6] text-red-700">{err}{' '}<Link href="/contact" className="text-accent">{en ? 'Contact us →' : 'Написати →'}</Link></p>}
            <p className="mt-4 text-[0.75rem] leading-[1.6] text-mid">
              {en ? 'Secure payment via WayForPay: card, Apple Pay, Google Pay. By paying you accept the ' : 'Безпечна оплата через WayForPay: картка, Apple Pay, Google Pay. Оплачуючи, ви погоджуєтесь з '}
              <Link href="/terms" className="text-accent">{en ? 'terms' : 'умовами'}</Link>.
            </p>
          </div>
        </div>

        {/* Перегляд */}
        <div className="order-1 lg:order-2">
          <div className="lg:sticky lg:top-[100px]">
            <div ref={boxRef} className="relative w-full overflow-hidden shadow-[0_24px_60px_rgba(34,26,61,0.18)]" style={{ aspectRatio: `${CARD_W} / ${CARD_H}` }}>
              <div style={{ width: CARD_W, height: CARD_H, transform: `scale(${scale})`, transformOrigin: 'top left', position: 'absolute', left: 0, top: 0 }}>
                <CardArt data={data} watermark />
              </div>
            </div>
            <p className="mt-3 text-center text-[0.75rem] text-mid">
              {en ? 'Preview · the final image has no watermark' : 'Перегляд · у готовій картинці водяного знака не буде'}
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
