import { useRef } from 'react'
import { motion } from 'motion/react'
import Art from './Art.jsx'
import AnimatedNumber from './AnimatedNumber.jsx'
import { FlameIcon, LeafIcon, PlusIcon } from './Icons.jsx'
import { buildLine, needsChoices } from '../lib/order.js'
import { useMenu, useOrder, useUi } from '../state/contexts.js'
import './ItemCard.css'

export function Prices({ item, countUp = false }) {
  if (item.prices.every((p) => p.price == null)) return <span className="prices prices--ask">Ask in store</span>
  if (item.prices.length === 1 && !item.prices[0].label) {
    return (
      <span className="prices">
        <AnimatedNumber value={item.prices[0].price} className="prices__main" countUp={countUp} />
      </span>
    )
  }
  return (
    <span className="prices prices--multi">
      {item.prices.map((p) => (
        <span key={p.label} className="prices__opt">
          <small>{p.label}</small>
          {p.price == null ? <b>—</b> : <AnimatedNumber value={p.price} countUp={countUp} />}
        </span>
      ))}
    </span>
  )
}

export default function ItemCard({ item, index }) {
  const tiltRef = useRef(null)
  const groups = useMenu().groupsFor(item.id)
  const { add } = useOrder()
  const { openItem, flyToCart, announce } = useUi()
  const customize = needsChoices(item, groups)

  const onMove = (e) => {
    const el = tiltRef.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
    el.style.setProperty('--ry', `${(px - 0.5) * 10}deg`)
    el.style.setProperty('--rx', `${(0.5 - py) * 8}deg`)
  }
  const onLeave = () => {
    const el = tiltRef.current
    if (!el) return
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--rx', '0deg')
  }

  const quickAdd = (e) => {
    if (customize) {
      openItem(item.id)
      return
    }
    const line = buildLine(item, groups)
    add(line)
    flyToCart(e.currentTarget.getBoundingClientRect())
    announce(`Added ${line.name} to your order`)
  }

  const veg = item.tags.includes('veg')
  const spicy = item.tags.includes('spicy')

  return (
    <motion.li
      className="card-slot"
      layout="position"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: Math.min(index, 8) * 0.045, ease: [0.22, 1, 0.36, 1] }}
    >
      <div ref={tiltRef} className="card" onPointerMove={onMove} onPointerLeave={onLeave}>
        <motion.div layoutId={`art-${item.id}`} className="card__art">
          <Art kind={item.art} seed={item.id} tags={item.tags} word={item.name} />
        </motion.div>

        <div className="card__flags">
          {veg && (
            <span className="flag flag--veg" title="Vegetarian">
              <LeafIcon /> <span className="sr-only">Vegetarian</span>
            </span>
          )}
          {spicy && (
            <span className="flag flag--spicy" title="Can be made spicy">
              <FlameIcon /> <span className="sr-only">Can be made spicy</span>
            </span>
          )}
          {item.serves && <span className="flag flag--serves">Serves {item.serves}</span>}
        </div>

        <div className="card__body">
          <h3 className="card__title">
            <button className="card__open" onClick={() => openItem(item.id)}>
              {item.name}
            </button>
          </h3>
          {item.desc && <p className="card__desc">{item.desc}</p>}
          <div className="card__foot">
            <Prices item={item} />
            <button
              className={`card__add ${customize ? 'card__add--custom' : ''}`}
              onClick={quickAdd}
              aria-label={customize ? `Customize ${item.name}` : `Add ${item.name} to order`}
            >
              {customize ? <span>Choose</span> : null}
              <PlusIcon />
            </button>
          </div>
        </div>
        <span className="card__spot" aria-hidden="true" />
      </div>
    </motion.li>
  )
}
