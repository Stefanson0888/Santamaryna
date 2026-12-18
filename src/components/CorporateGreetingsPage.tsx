'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLang } from '@/lib/lang'

type L = { en: string; ua: string }

const STEPS: { title: L; desc: L }[] = [
  {
    title: { en: 'Send the list', ua: 'Надсилаєте список' },
    desc: { en: 'Names, birthdays and emails or Telegram — a simple spreadsheet is enough.', ua: 'Імена, дати народження та email чи Telegram — вистачить звичайної таблиці.' },
  },
  {
    title: { en: 'Choose the occasions', ua: 'Обираєте свята' },
    desc: { en: 'Birthdays, New Year, Women’s Day, Defenders Day, your industry’s professional day.', ua: 'Дні народження, Новий рік, 8 Березня, День захисників, професійне свято галузі.' },
  },
  {
    title: { en: 'Add your brand', ua: 'Додаєте свій бренд' },
    desc: { en: 'Logo, colours and a signature — from the team or from the CEO.', ua: 'Логотип, кольори та підпис — від команди чи від керівника.' },
  },
  {
    title: { en: 'Forget about it', ua: 'Забуваєте про це' },
    desc: { en: 'Every employee gets a personal greeting on the right day. Automatically, all year.', ua: 'Кожен співробітник отримує персональне привітання в потрібний день. Автоматично, весь рік.' },
  },
]

const TIERS: { id: string; name: L; tagline: L; items: L[]; featured?: boolean }[] = [
  {
    id: 'card',
    name: { en: 'Card', ua: 'Листівка' },
    tagline: { en: 'A personal branded card for every occasion', ua: 'Персональна брендована листівка до кожного свята' },
    items: [
      { en: 'Employee’s name and personal wish', ua: 'Ім’я співробітника та персональне побажання' },
      { en: 'Your logo, colours and signature', ua: 'Ваш логотип, кольори та підпис' },
      { en: 'Correct Ukrainian grammar for every name', ua: 'Правильні звертання та закінчення для кожного імені' },
      { en: 'Delivery by email or Telegram', ua: 'Доставка на email або в Telegram' },
      { en: 'Monthly delivery report', ua: 'Щомісячний звіт про доставку' },
    ],
  },
  {
    id: 'motion',
    name: { en: 'Animation', ua: 'Анімація' },
    tagline: { en: 'A short animated greeting that feels like an event', ua: 'Коротке анімоване привітання, що відчувається як подія' },
    featured: true,
    items: [
      { en: 'Everything in Card', ua: 'Усе з рівня «Листівка»' },
      { en: '5–10 second animation with the employee’s name', ua: 'Анімація 5–10 секунд з ім’ям співробітника' },
      { en: 'Animated logo and branded scenes', ua: 'Анімований логотип і брендовані сцени' },
      { en: 'Music and festive effects', ua: 'Музика та святкові ефекти' },
      { en: 'Works in messengers and on phones', ua: 'Відкривається в месенджерах і на телефонах' },
    ],
  },
]

const SIZES = ['< 50', '50–200', '200–500', '500–1000', '1000+']

function SampleCard({ en }: { en: boolean }) {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[340px] overflow-hidden rounded-sm bg-[#16204A] p-7 text-left shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
      <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-bright/25 blur-2xl" />
      <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-[#C7B8F2]/20 blur-2xl" />
      <div className="relative flex h-full flex-col">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-bright text-[0.7rem] font-semibold text-charcoal">YC</span>
          <span className="text-[0.66rem] uppercase tracking-[0.18em] text-white/60">{en ? 'Your company' : 'Ваша компанія'}</span>
        </div>
        <div className="mt-auto">
          <div className="mb-2 text-[0.62rem] uppercase tracking-[0.2em] text-bright">{en ? 'Happy birthday' : 'З днем народження'}</div>
          <div className="font-display mb-3 text-[2.6rem] font-semibold leading-none tracking-tight text-cream">{en ? 'Olena,' : 'Олено,'}</div>
          <p className="mb-6 text-[0.82rem] leading-[1.6] text-white/70">
            {en
              ? 'Thank you for your energy and care for the team. May this year bring you bold ideas and good people around!'
              : 'Дякуємо за твою енергію та турботу про команду. Нехай цей рік принесе сміливі ідеї та добрих людей поруч!'}
          </p>
          <div className="text-[0.78rem] text-[#C7B8F2]">— {en ? 'Your team' : 'Твоя команда'}</div>
        </div>
      </div>
    </div>
  )
}

export default function CorporateGreetingsPage() {
  const { lang } = useLang()
  const en = lang === 'en'
  const tx = (l: L) => l[lang]

  const [form, setForm] = useState({ company: '', name: '', contact: '', size: '', tier: '', message: '', website: '' })
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [err, setErr] = useState('')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setErr('')
    if (!form.company.trim() || !form.name.trim() || !form.contact.trim()) {
      setErr(en ? 'Fill in company, your name and a contact' : 'Заповніть компанію, ваше ім’я та контакт')
      return
    }
    setState('sending')
    try {
      const r = await fetch('/api/pilot', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (!r.ok) throw new Error()
      setState('sent')
    } catch {
      setState('error')
    }
  }

  const label = 'mb-2 block text-[0.66rem] uppercase tracking-[0.16em] text-white/50'
  const input = 'w-full border border-white/15 bg-white/[0.04] px-4 py-3 text-[0.9rem] text-cream outline-none transition-colors placeholder:text-white/30 focus:border-bright'

  return (
    <main>
      {/* Hero */}
      <section className="theme-dark grid grid-cols-1 items-center gap-14 bg-charcoal px-5 pb-20 pt-[140px] sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:px-12 lg:pb-28 lg:pt-[180px]">
        <div>
          <Link href="/business" className="mb-6 inline-block text-[0.72rem] uppercase tracking-[0.16em] text-white/50 no-underline">
            ← {en ? 'Business' : 'Бізнес'}
          </Link>
          <div className="section-label">{en ? 'Corporate greetings' : 'Корпоративні привітання'}</div>
          <h1 className="font-display mb-6 text-[2.8rem] font-light leading-[1] text-cream sm:text-[3.8rem] lg:text-[4.4rem]">
            {en ? (
              <>Every employee greeted. <em className="text-accent not-italic">Every time.</em></>
            ) : (
              <>Кожного привітати. <em className="text-accent not-italic">Щоразу.</em></>
            )}
          </h1>
          <p className="mb-10 max-w-xl text-[0.95rem] leading-[1.85] text-white/60">
            {en
              ? 'An annual subscription: personal branded greetings for your team on birthdays and holidays. You send the list once — we take care of the rest, without reminders.'
              : 'Річна підписка: персональні брендовані привітання для вашої команди на дні народження та свята. Ви один раз надсилаєте список — далі все робимо ми, без нагадувань.'}
          </p>
          <a href="#pilot" className="inline-flex items-center bg-accent px-7 py-3.5 text-[0.72rem] uppercase tracking-[0.18em] text-charcoal no-underline">
            {en ? 'Request a pilot →' : 'Замовити пілот →'}
          </a>
        </div>
        <SampleCard en={en} />
      </section>

      {/* How it works */}
      <section className="bg-warm-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="section-label">{en ? 'How it works' : 'Як це працює'}</div>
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

      {/* Tiers */}
      <section className="bg-cream px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="section-label">{en ? 'Plans' : 'Рівні'}</div>
        <h2 className="font-display mb-12 text-[2.4rem] font-light leading-[1.05] text-charcoal sm:text-[3rem]">
          {en ? 'Two levels of care' : 'Два рівні турботи'}
        </h2>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {TIERS.map(t => (
            <div key={t.id} className={`relative flex flex-col p-8 lg:p-10 ${t.featured ? 'theme-dark bg-charcoal text-cream' : 'border border-black/[0.08] bg-warm-white'}`}>
              {t.featured && (
                <span className="absolute right-6 top-6 bg-accent px-3 py-1 text-[0.62rem] uppercase tracking-[0.14em] text-charcoal">
                  {en ? 'Most loved' : 'Найтепліше'}
                </span>
              )}
              <h3 className={`font-display mb-2 text-[2rem] font-light ${t.featured ? 'text-cream' : 'text-charcoal'}`}>{tx(t.name)}</h3>
              <p className={`mb-7 text-[0.88rem] leading-[1.7] ${t.featured ? 'text-white/60' : 'text-mid'}`}>{tx(t.tagline)}</p>
              <ul className={`m-0 mb-8 list-none space-y-3 border-t p-0 pt-6 ${t.featured ? 'border-white/10' : 'border-black/[0.08]'}`}>
                {t.items.map(i => (
                  <li key={i.en} className={`flex gap-3 text-[0.86rem] ${t.featured ? 'text-white/85' : 'text-charcoal'}`}>
                    <span className="text-accent">✓</span>
                    {tx(i)}
                  </li>
                ))}
              </ul>
              <div className={`mt-auto text-[0.84rem] ${t.featured ? 'text-white/60' : 'text-mid'}`}>
                {en ? 'Price per employee per year — depends on team size.' : 'Ціна за співробітника на рік — залежить від розміру команди.'}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-[0.86rem] leading-[1.7] text-mid">
          {en
            ? 'Personalized video greetings with a character or your CEO’s digital twin are coming next. Ask us if you’re interested.'
            : 'Персоналізовані відео-привітання з героєм або цифровим двійником керівника — наступний рівень, уже в роботі. Запитайте, якщо цікаво.'}
        </p>
      </section>

      {/* Trust */}
      <section className="bg-warm-white px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: { en: 'Approval mode', ua: 'Режим погодження' }, d: { en: 'Review greetings before they go out — or let them run on autopilot.', ua: 'Переглядайте привітання перед відправкою — або довірте автопілоту.' } },
            { t: { en: 'Personal data protected', ua: 'Захист персональних даних' }, d: { en: 'A data processing agreement and access only for what’s needed.', ua: 'Договір про обробку даних і доступ лише до необхідного.' } },
            { t: { en: 'Changes anytime', ua: 'Зміни будь-коли' }, d: { en: 'New hires, leavers, new holidays — just tell us.', ua: 'Нові люди, звільнення, нові свята — просто напишіть нам.' } },
            { t: { en: 'Pay by invoice', ua: 'Оплата за рахунком' }, d: { en: 'Annual contract and invoice for your accounting.', ua: 'Річний договір і рахунок для вашої бухгалтерії.' } },
          ].map(x => (
            <div key={x.t.en}>
              <h3 className="mb-2 text-[0.8rem] uppercase tracking-[0.14em] text-charcoal">{tx(x.t)}</h3>
              <p className="text-[0.86rem] leading-[1.75] text-mid">{tx(x.d)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pilot form */}
      <section id="pilot" className="theme-dark bg-charcoal px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-2xl">
          <div className="section-label">{en ? 'Pilot' : 'Пілот'}</div>
          <h2 className="font-display mb-4 text-[2.4rem] font-light leading-[1.05] text-cream sm:text-[3rem]">
            {en ? 'Try it with your team' : 'Спробуйте зі своєю командою'}
          </h2>
          <p className="mb-10 text-[0.92rem] leading-[1.8] text-white/60">
            {en
              ? 'Leave a request — we’ll show sample greetings in your brand and calculate the price for your team within one business day.'
              : 'Залиште заявку — покажемо приклади привітань у вашому бренді та розрахуємо ціну для вашої команди протягом одного робочого дня.'}
          </p>

          {state === 'sent' ? (
            <div className="border border-bright/40 p-8 text-center">
              <div className="font-display mb-2 text-[1.8rem] text-cream">{en ? 'Thank you!' : 'Дякуємо!'}</div>
              <p className="text-[0.9rem] text-white/60">{en ? 'We’ll get back to you within one business day.' : 'Ми зв’яжемося з вами протягом одного робочого дня.'}</p>
            </div>
          ) : (
            <form onSubmit={submit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={e => setForm({ ...form, website: e.target.value })} className="hidden" />
              <div>
                <label className={label} htmlFor="company">{en ? 'Company' : 'Компанія'}</label>
                <input id="company" className={input} value={form.company} maxLength={120} onChange={e => setForm({ ...form, company: e.target.value })} />
              </div>
              <div>
                <label className={label} htmlFor="pname">{en ? 'Your name' : 'Ваше ім’я'}</label>
                <input id="pname" className={input} value={form.name} maxLength={80} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className={label} htmlFor="contact">{en ? 'Email or phone' : 'Email або телефон'}</label>
                <input id="contact" className={input} value={form.contact} maxLength={120} onChange={e => setForm({ ...form, contact: e.target.value })} placeholder="hr@company.com" />
              </div>
              <div>
                <label className={label} htmlFor="size">{en ? 'Team size' : 'Кількість співробітників'}</label>
                <select id="size" className={input} value={form.size} onChange={e => setForm({ ...form, size: e.target.value })}>
                  <option value="" className="text-charcoal">—</option>
                  {SIZES.map(s => (
                    <option key={s} value={s} className="text-charcoal">{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={label} htmlFor="tier">{en ? 'Interested in' : 'Цікавить'}</label>
                <select id="tier" className={input} value={form.tier} onChange={e => setForm({ ...form, tier: e.target.value })}>
                  <option value="" className="text-charcoal">—</option>
                  {TIERS.map(t => (
                    <option key={t.id} value={t.name.ua} className="text-charcoal">{tx(t.name)}</option>
                  ))}
                  <option value="Не визначились" className="text-charcoal">{en ? 'Not sure yet' : 'Ще не визначились'}</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className={label} htmlFor="pmsg">{en ? 'Comment (optional)' : 'Коментар (необов’язково)'}</label>
                <textarea id="pmsg" className={`${input} min-h-[100px] resize-none`} value={form.message} maxLength={1500} onChange={e => setForm({ ...form, message: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" disabled={state === 'sending'} className="w-full bg-accent px-7 py-4 text-[0.74rem] uppercase tracking-[0.18em] text-charcoal transition-opacity disabled:opacity-60">
                  {state === 'sending' ? (en ? 'Sending…' : 'Надсилаємо…') : en ? 'Request a pilot' : 'Замовити пілот'}
                </button>
                {(err || state === 'error') && (
                  <p className="mt-3 text-[0.84rem] text-[#FF9C9C]">
                    {err || (en ? 'Something went wrong. Write to us: hello@santamaryna.com' : 'Щось пішло не так. Напишіть нам: hello@santamaryna.com')}
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}
