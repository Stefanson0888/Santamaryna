import { ImageResponse } from 'next/og'
import { NextRequest } from 'next/server'
import CardArt from '@/components/cards/CardArt'
import { CARD_H, CARD_W, clean } from '@/lib/cards'

import { readFile } from 'fs/promises'
import path from 'path'

export const runtime = 'nodejs'

const f = (name: string) =>
  readFile(path.join(process.cwd(), 'src/assets/fonts', name)).then(b => b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer)

let fontsPromise: Promise<ArrayBuffer[]> | null = null
function loadFonts() {
  fontsPromise ??= Promise.all([
    f('manrope-400-normal.woff'),
    f('manrope-600-normal.woff'),
    f('cormorant-garamond-500-italic.woff'),
  ])
  return fontsPromise
}

// Поки оплата не підключена, картинка завжди з водяним знаком.
// Чисту версію віддаватимемо лише для оплачених замовлень.
export async function POST(req: NextRequest) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return new Response('Bad request', { status: 400 })
  }
  const data = clean((body ?? {}) as Record<string, unknown>)
  const [m4, m6, ci] = await loadFonts()

  return new ImageResponse(<CardArt data={data} watermark />, {
    width: CARD_W,
    height: CARD_H,
    fonts: [
      { name: 'Manrope', data: m4, weight: 400, style: 'normal' },
      { name: 'Manrope', data: m6, weight: 600, style: 'normal' },
      { name: 'Cormorant Garamond', data: ci, weight: 500, style: 'italic' },
    ],
  })
}
