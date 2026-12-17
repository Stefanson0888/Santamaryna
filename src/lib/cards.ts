// Налаштування листівок. Ціну й тексти можна міняти тут.

// Ціна в гривнях — саме цю суму списує WayForPay
export const CARD_PRICE = { uah: 99 }

export type CardDesign = 'rose' | 'photo' | 'night'
export type CardLang = 'ua' | 'en'

export type CardData = {
  design: CardDesign
  lang: CardLang
  to: string // звертання, як пише клієнт: «Олю», «Андрію»
  wish: string
  from: string // підпис, необов'язково
  photo?: string // data:image/jpeg;base64,... (лише для дизайну photo)
}

export const LIMITS = { to: 24, from: 28, wish: 140 }

export const DESIGNS: { id: CardDesign; ua: string; en: string }[] = [
  { id: 'rose', ua: 'Класика', en: 'Classic' },
  { id: 'photo', ua: 'З фото', en: 'With photo' },
  { id: 'night', ua: 'Нічне небо', en: 'Night sky' },
]

export const WISHES: Record<CardLang, string[]> = {
  ua: [
    'Ти робиш кожен мій день світлішим. Дякую, що ти є.',
    'З тобою навіть звичайний вівторок — свято.',
    'Моє серце обрало тебе. І обирає щодня.',
    'Ти — моя улюблена людина в цілому світі.',
  ],
  en: [
    'You make every day of mine brighter. Thank you for being you.',
    'With you, even an ordinary Tuesday feels like a celebration.',
    'My heart chose you. And keeps choosing you every day.',
    'You are my favourite person in the whole world.',
  ],
}

export const HEADINGS: Record<CardLang, string> = {
  ua: 'З Днем закоханих',
  en: "Happy Valentine's Day",
}

export const CARD_W = 1080
export const CARD_H = 1350

export function clean(d: Partial<CardData>): CardData {
  const cut = (s: unknown, n: number) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, n)
  const design: CardDesign = ['rose', 'photo', 'night'].includes(String(d.design)) ? (d.design as CardDesign) : 'rose'
  const lang: CardLang = d.lang === 'en' ? 'en' : 'ua'
  const photo =
    design === 'photo' && typeof d.photo === 'string' && /^data:image\/(jpeg|png|webp);base64,/.test(d.photo) && d.photo.length < 1_500_000
      ? d.photo
      : undefined
  return {
    design,
    lang,
    to: cut(d.to, LIMITS.to),
    wish: cut(d.wish, LIMITS.wish),
    from: cut(d.from, LIMITS.from),
    photo,
  }
}
