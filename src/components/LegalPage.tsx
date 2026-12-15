'use client'

import { useLang } from '@/lib/lang'
import { LegalDoc, UPDATED } from '@/lib/legal'

export default function LegalPage({ doc }: { doc: Record<'en' | 'ua', LegalDoc> }) {
  const { lang } = useLang()
  const d = doc[lang]

  return (
    <main className="bg-warm-white px-5 pb-20 pt-[120px] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-3xl">
        <div className="section-label">SantaMaryna</div>
        <h1 className="font-cormorant mb-4 text-[2.6rem] font-light leading-[1.05] text-charcoal sm:text-[3.2rem]">
          {d.title}
        </h1>
        <p className="mb-10 text-[0.72rem] tracking-[0.1em] uppercase text-mid/70">
          {lang === 'en' ? 'Last updated' : 'Оновлено'}: {UPDATED}
        </p>
        {d.intro && <p className="mb-10 text-[0.92rem] leading-[1.9] text-mid">{d.intro}</p>}

        {d.blocks.map((b, i) => (
          <section key={i} className="mb-9">
            {b.h && (
              <h2 className="font-cormorant mb-3 text-[1.5rem] text-charcoal">{b.h}</h2>
            )}
            {b.p?.map((p, j) => (
              <p key={j} className="mb-3 text-[0.9rem] leading-[1.85] text-mid">{p}</p>
            ))}
            {b.list && (
              <ul className="list-none space-y-2 p-0">
                {b.list.map((li, j) => (
                  <li key={j} className="relative pl-5 text-[0.9rem] leading-[1.8] text-mid before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-accent">
                    {li}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </main>
  )
}
