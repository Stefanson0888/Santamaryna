'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang'
import { CARD_PRICE } from '@/lib/cards'

type L = { en: string; ua: string }

const PRODUCTS: { title: L; desc: L; price: L; href?: string; soon?: boolean; bg: string; icon: string }[] = [
  {
    title: { en: "Valentine's cards", ua: 'Листівки до Дня закоханих' },
    desc: {
      en: 'A personal card with a name, your words and a photo — see it instantly as you type.',
      ua: 'Персональна листівка з ім’ям, вашими словами та фото — бачите результат одразу.',
    },
    price: { en: `${CARD_PRICE.uah} UAH`, ua: `${CARD_PRICE.uah} ₴` },
    href: '/gifts/valentine',
    bg: 'linear-gradient(135deg,#F4C6D2 0%,#D97A95 100%)',
    icon: '♥',
  },
  {
    title: { en: 'Video greetings', ua: 'Відео-привітання' },
    desc: {
      en: 'A personalized video for a birthday, New Year or Christmas — with a name, photos and your wishes.',
      ua: 'Персоналізоване відео на день народження, Новий рік чи Різдво — з іменем, фото та вашими побажаннями.',
    },
    price: { en: 'from $29', ua: 'від $29' },
    href: '/video-greetings',
    bg: 'linear-gradient(135deg,#E2DAFA 0%,#C7B8F2 100%)',
    icon: '▶',
  },
  {
    title: { en: 'Personalized storybooks', ua: 'Персоналізовані книжки' },
    desc: {
      en: 'An illustrated story where your child or loved one is the main character.',
      ua: 'Ілюстрована історія, де головний герой — ваша дитина чи близька людина.',
    },
    price: { en: 'Coming soon', ua: 'Скоро' },
    soon: true,
    bg: 'linear-gradient(135deg,#DCE4FB 0%,#B9C6F2 100%)',
    icon: '✦',
  },
  {
    title: { en: 'More gifts', ua: 'Більше подарунків' },
    desc: {
      en: 'Portraits, posters and other personal gifts are on the way.',
      ua: 'Портрети, постери та інші персональні подарунки — вже в роботі.',
    },
    price: { en: 'Coming soon', ua: 'Скоро' },
    soon: true,
    bg: 'linear-gradient(135deg,#F2DDF0 0%,#DDB9DA 100%)',
    icon: '+',
  },
]

export default function GiftsPage() {
  const { lang } = useLang()
  const tx = (l: L) => l[lang]
  const en = lang === 'en'

  return (
    <main className="theme-gifts bg-cream px-5 pb-24 pt-[140px] sm:px-8 lg:px-12 lg:pt-[170px]">
      <div className="section-label">{en ? 'For you & loved ones' : 'Для себе і близьких'}</div>
      <h1 className="font-display mb-5 text-[3rem] font-light leading-[1] text-charcoal sm:text-[4rem]">
        {en ? (
          <>Gifts that feel <em className="text-accent not-italic">personal</em></>
        ) : (
          <>Подарунки, що <em className="text-accent not-italic">зворушують</em></>
        )}
      </h1>
      <p className="mb-14 max-w-xl text-[0.92rem] leading-[1.85] text-mid">
        {en
          ? 'Fill in a short form, pay online, and get your gift by email — usually within an hour.'
          : 'Заповніть коротку форму, оплатіть онлайн і отримайте подарунок на email — зазвичай протягом години.'}
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {PRODUCTS.map(p => {
          const card = (
            <div className={`h-full overflow-hidden border border-black/[0.06] bg-warm-white transition-all duration-300 ${p.soon ? 'opacity-70' : 'hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(26,24,20,0.08)]'}`}>
              <div className="flex h-48 items-center justify-center text-2xl text-white" style={{ background: p.bg }}>
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-white/20">{p.icon}</span>
              </div>
              <div className="p-6">
                <h2 className="font-display mb-2 text-[1.6rem] text-charcoal">{tx(p.title)}</h2>
                <p className="mb-6 text-[0.84rem] leading-[1.75] text-mid">{tx(p.desc)}</p>
                <div className="flex items-center justify-between border-t border-black/[0.06] pt-4">
                  <span className="font-display text-[1.3rem] text-charcoal">{tx(p.price)}</span>
                  {!p.soon && (
                    <span className="text-[0.7rem] uppercase tracking-[0.16em] text-accent">{en ? 'Choose →' : 'Обрати →'}</span>
                  )}
                </div>
              </div>
            </div>
          )
          return p.href ? (
            <Link key={p.title.en} href={p.href} className="no-underline">{card}</Link>
          ) : (
            <div key={p.title.en}>{card}</div>
          )
        })}
      </div>
    </main>
  )
}
