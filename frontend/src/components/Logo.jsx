import { useId } from 'react'
import './Logo.css'

const FLAME =
  'M62 196C34 186 22 160 28 132c4-18 16-30 20-46 6 14 4 26 14 34 2-22 10-40 4-66 18 16 32 40 30 72 8-8 10-20 8-32 14 16 18 42 10 66-6 20-24 34-52 36z'
const FLAME_INNER =
  'M66 192c-16-6-22-22-18-38 3-10 10-16 12-26 5 10 4 18 10 22 2-12 6-22 4-36 10 10 16 24 14 40 4-4 6-10 6-16 6 10 8 24 2 36-4 10-14 18-30 18z'

// Stacked doner cone: [top y, height, top width, bottom width]
const SEGMENTS = [
  [46, 24, 74, 66],
  [74, 22, 64, 54],
  [100, 22, 52, 42],
  [126, 20, 40, 30],
  [150, 18, 28, 16],
]

function segmentPath([y, h, wt, wb]) {
  const cx = 120
  return [
    `M${cx - wt / 2} ${y}`,
    `Q${cx} ${y - 7} ${cx + wt / 2} ${y}`,
    `L${cx + wb / 2} ${y + h}`,
    `Q${cx} ${y + h + 6} ${cx - wb / 2} ${y + h}`,
    'Z',
  ].join(' ')
}

/** Shawarma spit flanked by flames. `animated` adds flicker + spinning highlight. */
export default function Logo({ size = 120, animated = true, className = '', title = 'Yallah' }) {
  const uid = useId().replace(/:/g, '')
  const fire = `fire-${uid}`
  const core = `core-${uid}`
  const meat = `meat-${uid}`
  const clip = `clip-${uid}`

  return (
    <svg
      className={`logo ${animated ? 'logo--animated' : ''} ${className}`}
      width={size}
      height={size * (230 / 240)}
      viewBox="0 0 240 230"
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id={fire} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#e31b23" />
          <stop offset="0.55" stopColor="#ff6b1a" />
          <stop offset="1" stopColor="#ffc23d" />
        </linearGradient>
        <linearGradient id={core} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ffb627" />
          <stop offset="1" stopColor="#fff1c2" />
        </linearGradient>
        <linearGradient id={meat} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a50f15" />
          <stop offset="0.45" stopColor="#ff2a32" />
          <stop offset="1" stopColor="#8f0c12" />
        </linearGradient>
        <clipPath id={clip}>
          {SEGMENTS.map((s) => (
            <path key={s[0]} d={segmentPath(s)} />
          ))}
        </clipPath>
      </defs>

      {/* flames */}
      <g className="logo__flame logo__flame--l">
        <path d={FLAME} fill={`url(#${fire})`} />
        <path d={FLAME_INNER} fill={`url(#${core})`} opacity="0.55" />
      </g>
      <g transform="translate(240 0) scale(-1 1)">
        <g className="logo__flame logo__flame--r">
          <path d={FLAME} fill={`url(#${fire})`} />
          <path d={FLAME_INNER} fill={`url(#${core})`} opacity="0.55" />
        </g>
      </g>

      {/* spit */}
      <path d="M120 18v196" stroke="#ff2a32" strokeWidth="5" strokeLinecap="round" />
      <path
        d="M120 32a9 9 0 1 1 9-9"
        fill="none"
        stroke="#ff2a32"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M113 200l7 18 7-18z" fill="#ff2a32" />

      <g className="logo__cone">
        {SEGMENTS.map((s) => (
          <path key={s[0]} d={segmentPath(s)} fill={`url(#${meat})`} />
        ))}
        <g clipPath={`url(#${clip})`}>
          <rect className="logo__sheen" x="40" y="30" width="26" height="150" fill="#fff" opacity="0.22" />
          <rect className="logo__sheen logo__sheen--2" x="40" y="30" width="10" height="150" fill="#ffd28a" opacity="0.25" />
        </g>
      </g>
    </svg>
  )
}
