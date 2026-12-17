import { ImageResponse } from 'next/og'
import { readFile } from 'fs/promises'
import path from 'path'
import CardArt from '@/components/cards/CardArt'
import { CARD_H, CARD_W, CardData } from '@/lib/cards'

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

export async function renderCard(data: CardData, opts: { watermark: boolean; headers?: Record<string, string> }) {
  const [m4, m6, ci] = await loadFonts()
  return new ImageResponse(<CardArt data={data} watermark={opts.watermark} />, {
    width: CARD_W,
    height: CARD_H,
    headers: opts.headers,
    fonts: [
      { name: 'Manrope', data: m4, weight: 400, style: 'normal' },
      { name: 'Manrope', data: m6, weight: 600, style: 'normal' },
      { name: 'Cormorant Garamond', data: ci, weight: 500, style: 'italic' },
    ],
  })
}
