import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SantaMaryna — AI Creative Studio',
  description: 'AI creative studio: video, visuals, websites and automation for business — and personalized gifts for the people you love.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=Manrope:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-warm-white text-charcoal font-sans font-light antialiased">
        {children}
      </body>
    </html>
  )
}
