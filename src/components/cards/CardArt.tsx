// Дизайн листівки. Один і той самий компонент малює живий перегляд у браузері
// і готову картинку на сервері (next/og), тому тут лише inline-стилі та flex.

import { CardData, CARD_H, CARD_W, HEADINGS } from '@/lib/cards'

const HEART = 'M12 21.2s-7.6-4.7-10.1-9.4C.2 8.3 2.3 4.3 6.2 4.3c2.3 0 3.8 1.3 5.8 3.5 2-2.2 3.5-3.5 5.8-3.5 3.9 0 6 4 4.3 7.5-2.5 4.7-10.1 9.4-10.1 9.4z'

function Heart({ size, color, x, y, rotate = 0, opacity = 1, outline = false }: { size: number; color: string; x: number; y: number; rotate?: number; opacity?: number; outline?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      style={{ position: 'absolute', left: x, top: y, transform: `rotate(${rotate}deg)`, opacity }}
    >
      <path d={HEART} fill={outline ? 'none' : color} stroke={outline ? color : 'none'} strokeWidth={outline ? 0.9 : 0} />
    </svg>
  )
}

function nameSize(name: string, big: number) {
  const n = name.length
  if (n <= 7) return big
  if (n <= 12) return Math.round(big * 0.78)
  if (n <= 18) return Math.round(big * 0.6)
  return Math.round(big * 0.48)
}

function Watermark() {
  const rows = [0, 1, 2, 3, 4, 5]
  return (
    <div style={{ position: 'absolute', left: -200, top: -100, width: CARD_W + 400, height: CARD_H + 200, display: 'flex', flexDirection: 'column', justifyContent: 'space-around', transform: 'rotate(-24deg)', opacity: 0.22 }}>
      {rows.map(i => (
        <div key={i} style={{ display: 'flex', fontFamily: 'Manrope', fontWeight: 600, fontSize: 54, letterSpacing: 10, color: '#ffffff', textShadow: '0 0 6px rgba(0,0,0,0.6)' }}>
          SANTAMARYNA · PREVIEW · SANTAMARYNA · PREVIEW
        </div>
      ))}
    </div>
  )
}

// Маленький підпис бренду в кутку — є на кожній листівці
const BRAND_COLOR: Record<CardData['design'], string> = { rose: '#F7B6C6', photo: '#B23A5A', night: '#8C9BFF' }
function BrandMark({ design }: { design: CardData['design'] }) {
  return (
    <div style={{ position: 'absolute', right: 44, bottom: 36, display: 'flex', fontFamily: 'Manrope', fontWeight: 600, fontSize: 24, letterSpacing: 2, color: BRAND_COLOR[design], opacity: 0.75 }}>
      santamaryna.com
    </div>
  )
}

export default function CardArt({ data, watermark }: { data: CardData; watermark?: boolean }) {
  const to = data.to || (data.lang === 'en' ? 'My love' : 'Кохана')
  const wish = data.wish
  const from = data.from
  const heading = HEADINGS[data.lang]
  const base = { width: CARD_W, height: CARD_H, display: 'flex', position: 'relative' as const, overflow: 'hidden' as const }

  let inner: JSX.Element

  if (data.design === 'rose') {
    inner = (
      <div style={{ ...base, flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#6E1230', backgroundImage: 'radial-gradient(circle at 50% 38%, #A32647 0%, #6E1230 55%, #3F0A1C 100%)' }}>
        <Heart size={420} color="#ffffff" x={-90} y={-60} rotate={-18} opacity={0.06} />
        <Heart size={300} color="#ffffff" x={820} y={980} rotate={16} opacity={0.07} />
        <Heart size={90} color="#F7B6C6" x={860} y={170} rotate={12} opacity={0.9} />
        <Heart size={54} color="#F7B6C6" x={150} y={1080} rotate={-14} opacity={0.8} />
        <Heart size={36} color="#F7B6C6" x={930} y={300} rotate={-8} opacity={0.6} outline />
        <div style={{ position: 'absolute', left: 50, top: 50, width: CARD_W - 100, height: CARD_H - 100, border: '2px solid rgba(247,182,198,0.45)', display: 'flex' }} />
        <div style={{ display: 'flex', fontFamily: 'Manrope', fontWeight: 600, fontSize: 30, letterSpacing: 9, color: '#F7B6C6', textTransform: 'uppercase', marginBottom: 50 }}>{heading}</div>
        <div style={{ display: 'flex', fontFamily: 'Cormorant Garamond', fontStyle: 'italic', fontWeight: 500, fontSize: nameSize(to, 200), color: '#FFF4F6', lineHeight: 1, marginBottom: 60, textAlign: 'center', padding: '0 80px' }}>{to},</div>
        {wish && (
          <div style={{ display: 'flex', fontFamily: 'Manrope', fontWeight: 400, fontSize: 46, lineHeight: 1.45, color: '#FFE3EA', textAlign: 'center', maxWidth: 820, justifyContent: 'center' }}>{wish}</div>
        )}
        {from && (
          <div style={{ display: 'flex', fontFamily: 'Cormorant Garamond', fontStyle: 'italic', fontWeight: 500, fontSize: 64, color: '#F7B6C6', marginTop: 70 }}>— {from}</div>
        )}
      </div>
    )
  } else if (data.design === 'photo') {
    inner = (
      <div style={{ ...base, flexDirection: 'column', alignItems: 'center', backgroundColor: '#F7E4E8', backgroundImage: 'linear-gradient(160deg, #FBEFF1 0%, #F2D3DA 100%)', paddingTop: 110 }}>
        <Heart size={120} color="#E0607E" x={830} y={80} rotate={14} opacity={0.85} />
        <Heart size={60} color="#E0607E" x={120} y={140} rotate={-12} opacity={0.55} />
        <Heart size={44} color="#E0607E" x={900} y={1180} rotate={-6} opacity={0.5} outline />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', backgroundColor: '#ffffff', padding: '34px 34px 40px', transform: 'rotate(-3deg)', boxShadow: '0 30px 60px rgba(110,18,48,0.18)' }}>
          {data.photo ? (
            <img src={data.photo} width={560} height={600} style={{ width: 560, height: 600, objectFit: 'cover' }} />
          ) : (
            <div style={{ width: 560, height: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F4D9DF' }}>
              <svg width={200} height={200} viewBox="0 0 24 24"><path d={HEART} fill="#E0607E" /></svg>
            </div>
          )}
          <div style={{ display: 'flex', fontFamily: 'Cormorant Garamond', fontStyle: 'italic', fontWeight: 500, fontSize: 40, color: '#8A2340', marginTop: 22 }}>{heading}</div>
        </div>
        <div style={{ display: 'flex', fontFamily: 'Cormorant Garamond', fontStyle: 'italic', fontWeight: 500, fontSize: nameSize(to, 130), color: '#6E1230', lineHeight: 1, marginTop: 70, marginBottom: 26 }}>{to},</div>
        {wish && (
          <div style={{ display: 'flex', fontFamily: 'Manrope', fontWeight: 400, fontSize: 38, lineHeight: 1.45, color: '#7A3A4C', textAlign: 'center', maxWidth: 840, justifyContent: 'center' }}>{wish}</div>
        )}
        {from && (
          <div style={{ display: 'flex', fontFamily: 'Cormorant Garamond', fontStyle: 'italic', fontWeight: 500, fontSize: 52, color: '#B23A5A', marginTop: 30 }}>— {from}</div>
        )}
      </div>
    )
  } else {
    const stars = [
      [120, 140, 6], [300, 90, 4], [880, 160, 5], [980, 420, 3], [70, 520, 4], [940, 760, 5], [160, 1150, 5], [520, 70, 3], [760, 1230, 4], [420, 1270, 3],
    ]
    inner = (
      <div style={{ ...base, flexDirection: 'column', justifyContent: 'flex-end', backgroundColor: '#0E1422', backgroundImage: 'radial-gradient(circle at 70% 20%, #26306B 0%, #0E1422 60%)', padding: '0 90px 120px' }}>
        {stars.map(([x, y, s], i) => (
          <div key={i} style={{ position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: s, backgroundColor: '#C9D0FF', display: 'flex' }} />
        ))}
        <Heart size={430} color="#8C9BFF" x={540} y={150} rotate={10} opacity={0.9} outline />
        <Heart size={170} color="#C7B8F2" x={470} y={470} rotate={-12} opacity={0.95} />
        <div style={{ display: 'flex', fontFamily: 'Manrope', fontWeight: 600, fontSize: 28, letterSpacing: 9, color: '#8C9BFF', textTransform: 'uppercase', marginBottom: 34 }}>{heading}</div>
        <div style={{ display: 'flex', fontFamily: 'Manrope', fontWeight: 600, fontSize: nameSize(to, 150), color: '#EEF1FA', lineHeight: 1, letterSpacing: -4, marginBottom: 40 }}>{to},</div>
        {wish && (
          <div style={{ display: 'flex', fontFamily: 'Manrope', fontWeight: 400, fontSize: 42, lineHeight: 1.45, color: '#B9C0DB', maxWidth: 860 }}>{wish}</div>
        )}
        {from && (
          <div style={{ display: 'flex', fontFamily: 'Manrope', fontWeight: 600, fontSize: 40, color: '#C7B8F2', marginTop: 44 }}>— {from}</div>
        )}
      </div>
    )
  }

  return (
    <div style={{ ...base }}>
      {inner}
      <BrandMark design={data.design} />
      {watermark && <Watermark />}
    </div>
  )
}
