import { useId } from 'react'
import './Art.css'

// Line glyphs on a 64×64 grid. Stroke only, so they inherit `color`.
const GLYPHS = {
  bowl: (
    <>
      <path d="M8 30h48a24 22 0 0 1-48 0z" />
      <path d="M24 52h16" />
      <path d="M24 22c-3-4 3-6 0-10M32 22c-3-4 3-6 0-10M40 22c-3-4 3-6 0-10" />
    </>
  ),
  wrap: (
    <>
      <path d="M12 40 36 14a10 10 0 0 1 14 14L24 52a10 10 0 0 1-12-12z" />
      <path d="M40 18a6 6 0 0 1 6 6M42 24a2 2 0 0 1-2 2" />
      <path d="M22 38l6 4M28 31l6 4M34 24l5 3" />
    </>
  ),
  skewer: (
    <>
      <path d="M8 56 56 8" />
      <rect x="14" y="38" width="12" height="12" rx="3" transform="rotate(45 20 44)" />
      <circle cx="31" cy="33" r="6" />
      <rect x="36" y="20" width="12" height="12" rx="3" transform="rotate(45 42 26)" />
    </>
  ),
  plate: (
    <>
      <circle cx="32" cy="34" r="20" />
      <circle cx="32" cy="34" r="12" />
      <path d="M5 12v12a4 4 0 0 0 8 0V12M9 12v44" />
      <path d="M57 12c-6 4-6 16 0 20v24" />
    </>
  ),
  leaf: (
    <>
      <path d="M32 6C12 20 12 44 32 58 52 44 52 20 32 6z" />
      <path d="M32 12v44M32 24l-8-6M32 24l8-6M32 34l-10-7M32 34l10-7M32 44l-8-5M32 44l8-5" />
    </>
  ),
  soup: (
    <>
      <path d="M6 30h52c0 14-12 24-26 24S6 44 6 30z" />
      <path d="M24 58h16" />
      <path d="M46 6 36 28" />
      <ellipse cx="47.5" cy="6.5" rx="3" ry="4.5" transform="rotate(24 47.5 6.5)" />
      <path d="M18 22c-2-3 2-5 0-8M26 22c-2-3 2-5 0-8" />
    </>
  ),
  dip: (
    <>
      <ellipse cx="32" cy="30" rx="24" ry="8" />
      <path d="M8 30c0 14 10 22 24 22s24-8 24-22" />
      <path d="M22 30c4-5 16-5 20 0" />
      <circle cx="32" cy="29" r="2" />
    </>
  ),
  fries: (
    <>
      <path d="M16 28h32l-4 28H20z" />
      <path d="M22 28V12M28 28V8M34 28V11M40 28V14M26 40c4 3 8 3 12 0" />
    </>
  ),
  box: (
    <>
      <path d="M10 24 32 14l22 10v26L32 60 10 50z" />
      <path d="M10 24l22 10 22-10M32 34v26" />
      <path d="M21 19l22 10" />
    </>
  ),
  feast: (
    <>
      <path d="M4 44h56" />
      <path d="M8 44a24 10 0 0 0 48 0" />
      <circle cx="20" cy="36" r="8" />
      <circle cx="34" cy="31" r="11" />
      <circle cx="47" cy="37" r="7" />
      <path d="M34 20v-8M30 12h8" />
    </>
  ),
  quesadilla: (
    <>
      <path d="M8 46a24 24 0 0 1 48 0z" />
      <path d="M32 46 18 26M32 46l14-20M32 46V22" />
      <path d="M14 40h2M46 38h2M26 32h1M38 33h1" />
    </>
  ),
  salad: (
    <>
      <path d="M6 32h52c0 14-12 22-26 22S6 46 6 32z" />
      <path d="M18 32c-2-10 4-18 14-20-2 10-6 16-14 20zM46 32c2-10-4-18-14-20 2 10 6 16 14 20z" />
      <circle cx="32" cy="27" r="4" />
    </>
  ),
  mezze: (
    <>
      <circle cx="20" cy="22" r="11" />
      <circle cx="44" cy="22" r="11" />
      <circle cx="32" cy="44" r="12" />
      <path d="M15 22c3-3 7-3 10 0M39 22c3-3 7-3 10 0M26 44c4-4 8-4 12 0" />
    </>
  ),
  kids: (
    <path d="M32 8l7 15 16 2-12 11 3 16-14-8-14 8 3-16L9 25l16-2z" />
  ),
  shake: (
    <>
      <path d="M20 26h24l-4 32H24z" />
      <path d="M18 26c0-8 6-12 14-12s14 4 14 12" />
      <path d="M36 14l6-10" />
      <path d="M22 38h20" />
    </>
  ),
  grain: (
    <>
      <path d="M8 34h48a24 20 0 0 1-48 0z" />
      <path d="M14 34c2-10 10-16 18-16s16 6 18 16" />
      <path d="M24 28h.01M32 23h.01M40 28h.01M28 31h.01M36 31h.01M32 29h.01" strokeWidth="3.5" />
    </>
  ),
  shrimp: (
    <>
      <path d="M46 14C32 9 14 17 12 33c-1 10 6 18 16 18 6 0 10-4 10-8 0-5-4-8-9-7" />
      <path d="M21 21l6 9M14 31l10 3M30 15l2 11" />
      <path d="M38 44l9 8-1-11z" />
      <path d="M46 14c4-5 10-6 14-3M44 12c2-5 7-8 12-8" />
    </>
  ),
  falafel: (
    <>
      <circle cx="20" cy="40" r="11" />
      <circle cx="44" cy="40" r="11" />
      <circle cx="32" cy="21" r="11" />
      <path d="M16 37h.01M23 43h.01M41 37h.01M47 44h.01M29 18h.01M35 24h.01" strokeWidth="3.5" />
    </>
  ),
  pie: (
    <>
      <path d="M32 10 56 50H8z" />
      <path d="M32 10v40M20 30l12 20M44 30 32 50" />
    </>
  ),
  roll: (
    <>
      <path d="M10 18h36a6 9 0 0 1 0 18H10a6 9 0 0 1 0-18z" />
      <path d="M46 18a6 9 0 0 0 0 18" />
      <path d="M16 36h36a6 9 0 0 1 0 18H16" />
      <path d="M52 36a6 9 0 0 0 0 18" />
    </>
  ),
  pudding: (
    <>
      <path d="M16 28h32l-3 24a4 4 0 0 1-4 4H23a4 4 0 0 1-4-4z" />
      <path d="M16 28c2-8 8-12 16-12s14 4 16 12" />
      <path d="M27 20h.01M36 21h.01M32 17h.01" strokeWidth="3.5" />
    </>
  ),
  baklava: (
    <>
      <path d="M32 8 54 32 32 56 10 32z" />
      <path d="M20 21h24M14 28h36M14 36h36M20 43h24" />
      <path d="M32 32h.01" strokeWidth="5" />
    </>
  ),
  bottle: (
    <>
      <path d="M28 4h8v9c6 4 8 10 8 16v27a3 3 0 0 1-3 3H23a3 3 0 0 1-3-3V29c0-6 2-12 8-16z" />
      <path d="M20 36h24M20 46h24" />
    </>
  ),
}

// Tint by main protein.
const TINTS = {
  chicken: ['#ffb627', '#7a3b05'],
  beef: ['#ff3b30', '#5c0a0d'],
  shrimp: ['#ff7f6b', '#5e1a12'],
  veg: ['#8fd16b', '#1f3a12'],
  default: ['#ff6b1a', '#4a1706'],
}

function hash(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/**
 * Generated card art: tinted glow, an 8-point-star lattice, the dish name as
 * oversized outline type (like a poster), and a line glyph.
 * Same seed always gives the same composition.
 */
export default function Art({ kind = 'plate', seed = '', tags = [], word = '', className = '', big = false }) {
  const uid = useId().replace(/:/g, '')
  const h = hash(seed + kind)
  const tint = TINTS[tags.find((t) => TINTS[t]) ?? 'default']
  const rot = (h % 30) - 15
  const gx = 30 + (h % 40)
  const gy = 25 + ((h >> 5) % 40)
  const scale = 0.9 + ((h >> 9) % 20) / 100
  const [first, ...rest] = word.toUpperCase().split(' ')
  const second = rest.join(' ')
  const tx = -10 - ((h >> 3) % 50)
  const tilt = -4 - ((h >> 7) % 6)

  return (
    <div className={`art ${big ? 'art--big' : ''} ${className}`} style={{ '--tint': tint[0], '--tint-deep': tint[1] }}>
      <svg className="art__bg" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id={`g-${uid}`} cx={`${gx}%`} cy={`${gy}%`} r="85%">
            <stop offset="0" stopColor={tint[0]} stopOpacity="0.55" />
            <stop offset="0.45" stopColor={tint[1]} stopOpacity="0.55" />
            <stop offset="1" stopColor="#120d0b" stopOpacity="1" />
          </radialGradient>
          <pattern
            id={`p-${uid}`}
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
            patternTransform={`rotate(${rot}) scale(${scale})`}
          >
            <g fill="none" stroke="#fff4e6" strokeOpacity="0.09" strokeWidth="1">
              <rect x="12" y="12" width="16" height="16" />
              <rect x="12" y="12" width="16" height="16" transform="rotate(45 20 20)" />
              <path d="M0 20h4M36 20h4M20 0v4M20 36v4" />
            </g>
          </pattern>
        </defs>
        <rect width="400" height="240" fill={`url(#g-${uid})`} />
        <rect width="400" height="240" fill={`url(#p-${uid})`} />
        {word && (
          <g className="art__type" transform={`rotate(${tilt} 200 120)`}>
            <text x={tx} y={second ? 108 : 160}>
              {first}
            </text>
            {second && (
              <text x={tx + 40} y={210}>
                {second}
              </text>
            )}
          </g>
        )}
      </svg>
      <svg className="art__glyph" viewBox="0 0 64 64" aria-hidden="true">
        {GLYPHS[kind] ?? GLYPHS.plate}
      </svg>
    </div>
  )
}
