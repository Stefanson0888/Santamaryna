'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang'

type L = { en: string; ua: string }

const DIRECTIONS: { key: string; title: L; desc: L; items: L[] }[] = [
  {
    key: '01',
    title: { en: 'AI Creative', ua: 'AI Креатив' },
    desc: {
      en: 'Video and visuals for brands — without traditional shoots.',
      ua: 'Відео та візуали для брендів — без традиційних зйомок.',
    },
    items: [
      { en: 'AI video production & commercials', ua: 'AI-відео та рекламні ролики' },
      { en: 'AI avatars & digital twins', ua: 'Цифрові аватари та двійники' },
      { en: 'AI brand & product photography', ua: 'AI-фотосесії брендів і товарів' },
      { en: 'UGC-style ad creatives', ua: 'Реклама у стилі UGC' },
      { en: 'Scripts, storyboards & art direction', ua: 'Сценарії, розкадрування, арт-дирекція' },
      { en: 'Monthly content factory', ua: 'Щомісячна контент-фабрика' },
    ],
  },
  {
    key: '02',
    title: { en: 'Digital Development', ua: 'Розробка' },
    desc: {
      en: 'Fast, modern websites and web products that sell.',
      ua: 'Швидкі сучасні сайти та вебпродукти, що продають.',
    },
    items: [
      { en: 'Landing pages', ua: 'Посадкові сторінки' },
      { en: 'Corporate websites', ua: 'Корпоративні сайти' },
      { en: 'CMS & content management', ua: 'CMS та керування контентом' },
      { en: 'AI-powered web apps', ua: 'Вебзастосунки з ШІ' },
      { en: 'Website support', ua: 'Підтримка сайтів' },
    ],
  },
  {
    key: '03',
    title: { en: 'AI Automation', ua: 'AI Автоматизація' },
    desc: {
      en: 'AI agents and workflows that take routine off your team.',
      ua: 'AI-агенти та процеси, що знімають рутину з команди.',
    },
    items: [
      { en: 'AI chatbots & assistants', ua: 'AI-чат-боти та асистенти' },
      { en: 'Workflow automation (n8n, Make)', ua: 'Автоматизація процесів (n8n, Make)' },
      { en: 'Document automation', ua: 'Автоматизація документів' },
      { en: 'Content automation', ua: 'Автоматизація контенту' },
      { en: 'AI knowledge bases', ua: 'Бази знань з ШІ-пошуком' },
    ],
  },
]

const STEPS: { title: L; desc: L }[] = [
  { title: { en: 'Brief', ua: 'Бриф' }, desc: { en: 'A short call or form: goals, audience, deadlines.', ua: 'Коротка розмова чи форма: цілі, аудиторія, строки.' } },
  { title: { en: 'Concept', ua: 'Концепція' }, desc: { en: 'Direction, script or prototype — approved before production.', ua: 'Напрям, сценарій чи прототип — погоджуємо до виробництва.' } },
  { title: { en: 'Production', ua: 'Виробництво' }, desc: { en: 'We create, with up to two rounds of revisions included.', ua: 'Створюємо, до двох раундів правок включено.' } },
  { title: { en: 'Delivery', ua: 'Здача' }, desc: { en: 'Final files, handover and support if needed.', ua: 'Фінальні файли, передача та підтримка за потреби.' } },
]

const TRUST: L[] = [
  { en: 'NDA on request', ua: 'NDA за запитом' },
  { en: 'Written consent for every digital twin and voice', ua: 'Письмова згода на кожен цифровий двійник і голос' },
  { en: 'Client data is never used to train models', ua: 'Дані клієнтів не використовуються для навчання моделей' },
  { en: 'Commercial rights included', ua: 'Комерційні права включено' },
]

export default function BusinessPage() {
  const { lang } = useLang()
  const tx = (l: L) => l[lang]
  const en = lang === 'en'

  return (
    <main>
      {/* Hero */}
      <section className="theme-dark bg-charcoal px-5 pb-20 pt-[150px] sm:px-8 lg:px-12 lg:pb-28 lg:pt-[190px]">
        <div className="section-label">{en ? 'AI Creative Studio' : 'AI Креативна студія'}</div>
        <h1 className="font-display mb-6 max-w-4xl text-[3.2rem] font-light leading-[0.95] text-cream sm:text-[4.4rem] lg:text-[5.6rem]">
          Create. Build. <em className="text-accent not-italic">Automate.</em>
        </h1>
        <p className="mb-10 max-w-xl text-[0.95rem] leading-[1.85] text-white/60">
          {en
            ? 'We combine artificial intelligence, creative expertise and software engineering to create content, build digital products and change the way businesses work.'
            : 'Ми поєднуємо штучний інтелект, креативну експертизу та програмну інженерію, щоб створювати контент, розробляти цифрові продукти й змінювати те, як працює бізнес.'}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="inline-flex items-center justify-center bg-accent px-7 py-3.5 text-[0.72rem] uppercase tracking-[0.18em] text-charcoal no-underline">
            {en ? 'Start a project →' : 'Почати проєкт →'}
          </Link>
          <Link href="/portfolio" className="inline-flex items-center justify-center border border-white/20 px-7 py-3.5 text-[0.72rem] uppercase tracking-[0.18em] text-cream no-underline">
            {en ? 'See our work' : 'Наші роботи'}
          </Link>
        </div>
      </section>

      {/* Directions */}
      <section className="bg-warm-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="section-label">{en ? 'What we do' : 'Що ми робимо'}</div>
        <h2 className="font-display mb-14 text-[2.6rem] font-light leading-[1.05] text-charcoal sm:text-[3.2rem]">
          {en ? 'Three directions, one team' : 'Три напрями, одна команда'}
        </h2>
        <div className="grid grid-cols-1 gap-px bg-black/[0.08] lg:grid-cols-3">
          {DIRECTIONS.map(d => (
            <div key={d.key} className="bg-warm-white p-7 lg:p-10">
              <div className="font-display mb-6 text-[1rem] text-accent">{d.key}</div>
              <h3 className="font-display mb-3 text-[2rem] font-light text-charcoal">{tx(d.title)}</h3>
              <p className="mb-7 text-[0.86rem] leading-[1.8] text-mid">{tx(d.desc)}</p>
              <ul className="m-0 list-none space-y-3 border-t border-black/[0.08] p-0 pt-6">
                {d.items.map(i => (
                  <li key={i.en} className="text-[0.84rem] text-charcoal">— {tx(i)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Corporate greetings */}
      <section className="theme-dark bg-charcoal px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <Link href="/business/greetings" className="group grid grid-cols-1 items-center gap-6 border border-white/10 p-8 no-underline transition-colors hover:border-accent lg:grid-cols-[1fr_auto] lg:p-12">
          <div>
            <div className="section-label">{en ? 'New · HR subscription' : 'Новинка · підписка для HR'}</div>
            <h2 className="font-display mb-3 text-[2.2rem] font-light leading-[1.05] text-cream sm:text-[2.8rem]">
              {en ? 'Corporate greetings for every employee' : 'Корпоративні привітання для кожного співробітника'}
            </h2>
            <p className="max-w-2xl text-[0.9rem] leading-[1.8] text-white/60">
              {en
                ? 'Personal branded cards and animations on birthdays and holidays — automatically, all year.'
                : 'Персональні брендовані листівки та анімації на дні народження і свята — автоматично, весь рік.'}
            </p>
          </div>
          <span className="inline-flex w-fit items-center bg-accent px-7 py-3.5 text-[0.72rem] uppercase tracking-[0.18em] text-charcoal">
            {en ? 'Learn more →' : 'Детальніше →'}
          </span>
        </Link>
      </section>

      {/* Legal niche */}
      <section className="grid grid-cols-1 bg-cream lg:grid-cols-[1.2fr_1fr]">
        <div className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="section-label">{en ? 'Industry focus' : 'Галузевий фокус'}</div>
          <h2 className="font-display mb-6 text-[2.6rem] font-light leading-[1.05] text-charcoal sm:text-[3.2rem]">
            {en ? (
              <>AI content for <em className="text-accent not-italic">law firms</em></>
            ) : (
              <>AI-контент для <em className="text-accent not-italic">юридичних фірм</em></>
            )}
          </h2>
          <p className="mb-8 max-w-lg text-[0.92rem] leading-[1.85] text-mid">
            {en
              ? 'Digital twins of attorneys, libraries of educational and short-form videos, multilingual content — produced monthly, with expert review and strict confidentiality.'
              : 'Цифрові двійники юристів, бібліотеки освітніх і коротких відео, багатомовний контент — щомісяця, з експертною перевіркою та суворою конфіденційністю.'}
          </p>
          <Link href="/contact" className="inline-flex items-center bg-charcoal px-7 py-3.5 text-[0.72rem] uppercase tracking-[0.18em] text-warm-white no-underline">
            {en ? 'Discuss your firm →' : 'Обговорити вашу фірму →'}
          </Link>
        </div>
        <div className="flex flex-col justify-center gap-5 border-t border-black/[0.08] px-5 py-14 sm:px-8 lg:border-l lg:border-t-0 lg:px-12">
          {TRUST.map(t => (
            <div key={t.en} className="flex items-center gap-4 text-[0.88rem] text-charcoal">
              <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center border border-accent text-[0.7rem] text-accent">✓</span>
              {tx(t)}
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-warm-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="section-label">{en ? 'How we work' : 'Як ми працюємо'}</div>
        <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <div key={s.title.en}>
              <div className="font-display mb-3 text-[2.6rem] font-light text-accent">0{i + 1}</div>
              <h3 className="mb-2 text-[0.8rem] uppercase tracking-[0.16em] text-charcoal">{tx(s.title)}</h3>
              <p className="text-[0.86rem] leading-[1.8] text-mid">{tx(s.desc)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="theme-dark bg-charcoal px-5 py-20 text-center sm:px-8 lg:px-12 lg:py-24">
        <h2 className="font-display mb-8 text-[2.4rem] font-light text-cream sm:text-[3rem]">
          {en ? 'Have a project in mind?' : 'Є проєкт на думці?'}
        </h2>
        <Link href="/contact" className="inline-flex items-center bg-accent px-8 py-4 text-[0.72rem] uppercase tracking-[0.18em] text-charcoal no-underline">
          {en ? 'Tell us about it →' : 'Розкажіть нам →'}
        </Link>
      </section>
    </main>
  )
}
