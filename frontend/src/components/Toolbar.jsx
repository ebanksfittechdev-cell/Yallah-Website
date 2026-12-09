import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { FlameIcon, LeafIcon } from './Icons.jsx'
import './Toolbar.css'

const PROTEINS = [
  { id: 'all', label: 'Everything' },
  { id: 'veg', label: 'Vegetarian', icon: LeafIcon },
  { id: 'chicken', label: 'Chicken' },
  { id: 'beef', label: 'Beef' },
  { id: 'shrimp', label: 'Shrimp' },
]
const PRICE_MIN = 5

/** Sticky bar: category tabs with scroll-spy plus filter chips and a price slider. */
export default function Toolbar({ sections, active, onJump, filters, setFilters, resetFilters, priceCeiling, resultCount }) {
  const barRef = useRef(null)
  const navRef = useRef(null)

  // Publish the toolbar height so sections can offset their scroll position.
  useEffect(() => {
    const el = barRef.current
    const ro = new ResizeObserver(() =>
      document.documentElement.style.setProperty('--toolbar-h', `${el.offsetHeight}px`),
    )
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Keep the active tab centred in the horizontal scroller.
  useEffect(() => {
    const nav = navRef.current
    const btn = nav?.querySelector(`[data-id="${active}"]`)
    if (!btn) return
    nav.scrollTo({ left: btn.offsetLeft - nav.clientWidth / 2 + btn.offsetWidth / 2, behavior: 'smooth' })
  }, [active])

  const ceiling = Math.max(priceCeiling, PRICE_MIN + 1)
  const maxPrice = filters.maxPrice ?? ceiling
  const filtered = filters.protein !== 'all' || filters.spicy || filters.maxPrice != null
  const pct = ((maxPrice - PRICE_MIN) / (ceiling - PRICE_MIN)) * 100

  return (
    <div ref={barRef} className="toolbar">
      <div className="container">
        <nav ref={navRef} className="toolbar__nav" aria-label="Menu sections">
          {sections.map((s) => (
            <button
              key={s.id}
              data-id={s.id}
              className={`tab ${active === s.id ? 'tab--active' : ''}`}
              onClick={() => onJump(s.id)}
              aria-current={active === s.id ? 'true' : undefined}
            >
              {active === s.id && (
                <motion.span layoutId="tab-pill" className="tab__pill" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />
              )}
              <span className="tab__label">{s.nav}</span>
            </button>
          ))}
        </nav>

        <div className="toolbar__filters" role="group" aria-label="Filters">
          <div className="chips" role="radiogroup" aria-label="Protein">
            {PROTEINS.map((p) => {
              const on = filters.protein === p.id
              const Icon = p.icon
              return (
                <button
                  key={p.id}
                  role="radio"
                  aria-checked={on}
                  className={`chip ${on ? 'chip--on' : ''}`}
                  onClick={() => setFilters((f) => ({ ...f, protein: p.id }))}
                >
                  {Icon && <Icon />}
                  {p.label}
                </button>
              )
            })}
            <button
              aria-pressed={filters.spicy}
              className={`chip chip--spicy ${filters.spicy ? 'chip--on' : ''}`}
              onClick={() => setFilters((f) => ({ ...f, spicy: !f.spicy }))}
            >
              <FlameIcon /> Can be spicy
            </button>
          </div>

          <label className="range">
            <span className="range__label">
              Under <b>${maxPrice}</b>
            </span>
            <input
              type="range"
              min={PRICE_MIN}
              max={ceiling}
              step={1}
              value={maxPrice}
              style={{ '--pct': `${pct}%` }}
              onChange={(e) => {
                const v = Number(e.target.value)
                setFilters((f) => ({ ...f, maxPrice: v >= ceiling ? null : v }))
              }}
              aria-label="Maximum price"
            />
          </label>

          {filtered && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="toolbar__reset"
              onClick={resetFilters}
            >
              Reset · {resultCount} item{resultCount === 1 ? '' : 's'}
            </motion.button>
          )}
        </div>
      </div>
    </div>
  )
}
