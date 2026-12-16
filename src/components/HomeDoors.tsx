'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang'

export default function HomeDoors() {
  const { lang } = useLang()
  const en = lang === 'en'

  return (
    <main className="grid min-h-screen grid-cols-1 pt-[72px] lg:grid-cols-2">
      {/* Business */}
      <Link
        href="/business"
        className="theme-dark group relative flex flex-col justify-end overflow-hidden bg-charcoal px-6 py-16 no-underline sm:px-10 lg:px-14 lg:py-20"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-accent/10 blur-3xl transition-transform duration-700 group-hover:scale-110" />
        <div className="section-label animate-fade-up">{en ? 'For business' : 'Для бізнесу'}</div>
        <h1 className="font-display animate-fade-up-1 mb-5 text-[3rem] font-light leading-[0.95] text-cream sm:text-[4rem] lg:text-[4.6rem]">
          Create. Build.
          <br />
          <em className="text-accent not-italic">Automate.</em>
        </h1>
        <p className="animate-fade-up-2 mb-10 max-w-md text-[0.92rem] leading-[1.8] text-white/60">
          {en
            ? 'AI-powered video and visuals, websites and digital products, AI agents and business automation.'
            : 'AI-відео та візуали, сайти й цифрові продукти, AI-агенти та автоматизація бізнесу.'}
        </p>
        <span className="animate-fade-up-3 inline-flex w-fit items-center gap-3 border border-white/20 px-7 py-3.5 text-[0.72rem] uppercase tracking-[0.18em] text-cream transition-colors group-hover:border-accent group-hover:bg-accent">
          {en ? 'Explore services →' : 'Переглянути послуги →'}
        </span>
      </Link>

      {/* Gifts */}
      <Link
        href="/gifts"
        className="theme-gifts group relative flex flex-col justify-end overflow-hidden bg-cream px-6 py-16 no-underline sm:px-10 lg:px-14 lg:py-20"
      >
        <div className="pointer-events-none absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-accent-light blur-3xl transition-transform duration-700 group-hover:scale-110" />
        <div className="section-label animate-fade-up relative">{en ? 'For you & loved ones' : 'Для себе і близьких'}</div>
        <h2 className="font-display animate-fade-up-1 relative mb-5 text-[3rem] font-light leading-[0.95] text-charcoal sm:text-[4rem] lg:text-[4.6rem]">
          {en ? (
            <>
              Personal
              <br />
              <em className="text-accent not-italic">gifts</em>
            </>
          ) : (
            <>
              Персональні
              <br />
              <em className="text-accent not-italic">подарунки</em>
            </>
          )}
        </h2>
        <p className="animate-fade-up-2 relative mb-10 max-w-md text-[0.92rem] leading-[1.8] text-mid">
          {en
            ? 'Video greetings and storybooks made with AI around a name, a photo and a story. Ready fast, ordered online.'
            : 'Відео-привітання та книжки, створені з ШІ навколо імені, фото та історії. Швидко, замовлення онлайн.'}
        </p>
        <span className="animate-fade-up-3 relative inline-flex w-fit items-center gap-3 bg-charcoal px-7 py-3.5 text-[0.72rem] uppercase tracking-[0.18em] text-warm-white transition-colors group-hover:bg-accent">
          {en ? 'Choose a gift →' : 'Обрати подарунок →'}
        </span>
      </Link>
    </main>
  )
}
