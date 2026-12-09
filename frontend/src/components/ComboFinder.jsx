import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import AnimatedNumber from './AnimatedNumber.jsx'
import { UsersIcon } from './Icons.jsx'
import { minPrice } from '../lib/menuData.js'
import { buildLine } from '../lib/order.js'
import { useMenu, useOrder, useUi } from '../state/contexts.js'
import './ComboFinder.css'

const MAX_PEOPLE = 40

/**
 * Cheapest mix of combos that seats at least `n` people (ties: fewest empty seats).
 * Works for any set of combos: cost[s] = cheapest way to seat exactly s people.
 */
function bestPlan(n, combos) {
  if (!combos.length) return null
  const limit = n + Math.max(...combos.map((c) => c.serves))
  const cost = new Array(limit + 1).fill(Infinity)
  const via = new Array(limit + 1).fill(-1)
  cost[0] = 0
  for (let s = 1; s <= limit; s++) {
    combos.forEach((c, i) => {
      if (s >= c.serves && cost[s - c.serves] + c.price < cost[s] - 0.001) {
        cost[s] = cost[s - c.serves] + c.price
        via[s] = i
      }
    })
  }
  let seats = -1
  for (let s = n; s <= limit; s++) if (cost[s] < Infinity && (seats < 0 || cost[s] < cost[seats] - 0.001)) seats = s
  if (seats < 0) return null
  const counts = combos.map(() => 0)
  for (let s = seats; s > 0; s -= combos[via[s]].serves) counts[via[s]]++
  return { counts, seats, cost: Math.round(cost[seats] * 100) / 100 }
}

export default function ComboFinder() {
  const { derived, getItem, groupsFor } = useMenu()
  const combos = useMemo(
    () =>
      derived.comboIds
        .map(getItem)
        .map((item) => ({ item, serves: item.serves, price: minPrice(item) }))
        .sort((a, b) => a.serves - b.serves),
    [derived, getItem],
  )
  const [people, setPeople] = useState(6)
  const plan = useMemo(() => bestPlan(people, combos), [people, combos])
  const { add } = useOrder()
  const { flyToCart, announce } = useUi()
  const btnRef = useRef(null)
  const pct = ((people - 1) / (MAX_PEOPLE - 1)) * 100

  if (!plan) return null

  const addPlan = () => {
    plan.counts.forEach((qty, i) => {
      if (!qty) return
      const { item } = combos[i]
      add(buildLine(item, groupsFor(item.id), 0, undefined, qty))
    })
    flyToCart(btnRef.current?.getBoundingClientRect())
    announce(`Added family combos for ${people} to your order`)
  }

  return (
    <motion.div
      className="finder"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="finder__left">
        <p className="eyebrow">Combo calculator</p>
        <h3 className="finder__title">How many are you feeding?</h3>

        <div className="finder__count">
          <button aria-label="Fewer people" onClick={() => setPeople((p) => Math.max(1, p - 1))}>
            −
          </button>
          <output aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={people}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -24, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              >
                {people}
              </motion.span>
            </AnimatePresence>
            <small>{people === 1 ? 'person' : 'people'}</small>
          </output>
          <button aria-label="More people" onClick={() => setPeople((p) => Math.min(MAX_PEOPLE, p + 1))}>
            +
          </button>
        </div>

        <input
          className="finder__slider"
          type="range"
          min={1}
          max={MAX_PEOPLE}
          value={people}
          style={{ '--pct': `${pct}%` }}
          onChange={(e) => setPeople(Number(e.target.value))}
          aria-label="Number of people"
        />

        <div className="finder__seats" aria-hidden="true">
          {Array.from({ length: plan.seats }, (_, i) => (
            <motion.span
              key={i}
              className={`seat ${i < people ? 'seat--on' : ''}`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 600, damping: 20, delay: Math.min(i, 20) * 0.01 }}
            >
              <UsersIcon />
            </motion.span>
          ))}
        </div>
      </div>

      <div className="finder__right">
        <p className="finder__label">Best value</p>
        <ul className="finder__plan">
          <AnimatePresence mode="popLayout" initial={false}>
            {plan.counts.map((qty, i) =>
              qty ? (
                <motion.li
                  key={combos[i].item.id}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <b>{qty}×</b> {combos[i].item.name}
                  <span>${(combos[i].price * qty).toFixed(2)}</span>
                </motion.li>
              ) : null,
            )}
          </AnimatePresence>
        </ul>
        <div className="finder__totals">
          <div>
            <small>Total</small>
            <AnimatedNumber value={plan.cost} countUp={false} className="finder__total" />
          </div>
          <div>
            <small>Per person</small>
            <AnimatedNumber value={plan.cost / people} countUp={false} className="finder__pp" />
          </div>
        </div>
        {plan.seats > people && (
          <p className="finder__extra">
            Feeds {plan.seats}, so there’s room for {plan.seats - people} more (or leftovers).
          </p>
        )}
        <button ref={btnRef} className="btn btn-fire" onClick={addPlan}>
          Add to order
        </button>
      </div>
    </motion.div>
  )
}
