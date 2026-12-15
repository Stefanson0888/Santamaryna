'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang'
import { FAQ } from '@/lib/legal'

export default function FaqList() {
  const { lang } = useLang()

  return (
    <main className="bg-warm-white px-5 pb-20 pt-[120px] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-3xl">
        <div className="section-label">FAQ</div>
        <h1 className="font-cormorant mb-10 text-[2.6rem] font-light leading-[1.05] text-charcoal sm:text-[3.2rem]">
          {lang === 'en' ? 'Frequently asked questions' : 'Часті запитання'}
        </h1>

        <div className="border-t border-black/[0.08]">
          {FAQ[lang].map(item => (
            <details key={item.q} className="group border-b border-black/[0.08] py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[1rem] text-charcoal [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="text-accent transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-[0.9rem] leading-[1.85] text-mid">{item.a}</p>
            </details>
          ))}
        </div>

        <p className="mt-12 text-[0.9rem] text-mid">
          {lang === 'en' ? 'Didn’t find an answer? ' : 'Не знайшли відповідь? '}
          <Link href="/contact" className="text-accent">
            {lang === 'en' ? 'Write to us →' : 'Напишіть нам →'}
          </Link>
        </p>
      </div>
    </main>
  )
}
