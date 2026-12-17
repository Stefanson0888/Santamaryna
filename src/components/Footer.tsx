'use client'

import Link from 'next/link'
import { useLang } from '@/lib/lang'
import { SELLER } from '@/lib/legal'

export default function Footer() {
  const { lang } = useLang()
  const year = new Date().getFullYear()

  const links = [
    { href: '/faq', en: 'FAQ', ua: 'FAQ' },
    { href: '/terms', en: 'Terms', ua: 'Умови' },
    { href: '/privacy', en: 'Privacy', ua: 'Приватність' },
    { href: '/payment-policy', en: 'Payment Policy', ua: 'Оплата і повернення' },
  ]

  return (
    <footer className="theme-dark border-t border-white/[0.06] bg-charcoal px-5 py-8 md:px-12 md:py-6">
      <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
        <span
          className="text-[1.05rem] tracking-[0.1em] text-cream"
          
        >
          Santa<span className="text-accent">Maryna</span>
        </span>

        <div className="flex flex-wrap justify-center gap-x-5 gap-y-3">
          {links.map(link => (
            <Link
              key={link.en}
              href={link.href}
              className="text-[0.65rem] tracking-[0.12em] uppercase text-light/50 no-underline transition-colors hover:text-cream"
            >
              {lang === 'en' ? link.en : link.ua}
            </Link>
          ))}
        </div>

        <span className="text-center text-[0.65rem] leading-[1.6] tracking-[0.05em] text-light/40 sm:text-right">
          © {year} SantaMaryna
          <br />
          {lang === 'en' ? SELLER.nameEn : SELLER.nameUa} · {lang === 'en' ? 'Tax ID' : 'РНОКПП'} {SELLER.taxId}
          <br />
          {lang === 'en' ? SELLER.addressEn : SELLER.addressUa} ·{' '}
          <a href={`tel:${SELLER.phone.replace(/\s/g, '')}`} className="text-light/40 no-underline hover:text-cream">{SELLER.phone}</a> ·{' '}
          <a href={`mailto:${SELLER.email}`} className="text-light/40 no-underline hover:text-cream">{SELLER.email}</a>
        </span>
      </div>
    </footer>
  )
}
