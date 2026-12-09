import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { CartCount } from './Header.jsx'
import { BagIcon, CheckIcon, MenuIcon, SearchIcon, UsersIcon } from './Icons.jsx'
import { useOrder, useUi } from '../state/contexts.js'
import './Overlays.css'

/** Thin flame bar at the top tracking scroll position. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, mass: 0.3 })
  return <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />
}

/** Embers that arc from an "Add" button into the order bag. */
export function Flights() {
  const { flights, endFlight } = useUi()
  return (
    <div className="flights" aria-hidden="true">
      <AnimatePresence>
        {flights.map((f) => {
          const midX = (f.from.x + f.to.x) / 2
          const midY = Math.min(f.from.y, f.to.y) - 120
          return (
            <motion.span
              key={f.id}
              className="flight"
              initial={{ x: f.from.x, y: f.from.y, scale: 0.4, opacity: 0 }}
              animate={{
                x: [f.from.x, midX, f.to.x],
                y: [f.from.y, midY, f.to.y],
                scale: [0.6, 1.3, 0.4],
                opacity: [1, 1, 0.9],
              }}
              transition={{ duration: 0.75, ease: [0.45, 0, 0.2, 1], times: [0, 0.45, 1] }}
              onAnimationComplete={() => endFlight(f.id)}
            />
          )
        })}
      </AnimatePresence>
    </div>
  )
}

/** Visible toast + screen reader live region for order updates. */
export function Announcer() {
  const { announcement } = useUi()
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!announcement) return undefined
    const t = setTimeout(() => setToast({ id: Date.now(), text: announcement }), 0)
    const hide = setTimeout(() => setToast(null), 2400)
    return () => {
      clearTimeout(t)
      clearTimeout(hide)
    }
  }, [announcement])

  return (
    <>
      <div className="sr-only" aria-live="polite" role="status">
        {announcement}
      </div>
      <div className="toast-zone" aria-hidden="true">
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              className="toast"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 500, damping: 32 }}
            >
              <span className="toast__icon">
                <CheckIcon />
              </span>
              {toast.text}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}

/** Phone-only bottom navigation. */
export function MobileTabBar() {
  const { count, total } = useOrder()
  const { setPaletteOpen, setDrawerOpen, registerCartTarget } = useUi()
  return (
    <nav className="tabbar" aria-label="Quick actions">
      <a href="#menu" className="tabbar__btn">
        <MenuIcon />
        <span>Menu</span>
      </a>
      <button className="tabbar__btn" onClick={() => setPaletteOpen(true)}>
        <SearchIcon />
        <span>Search</span>
      </button>
      <a href="#family" className="tabbar__btn">
        <UsersIcon />
        <span>Combos</span>
      </a>
      <button
        ref={registerCartTarget}
        className="tabbar__order"
        onClick={() => setDrawerOpen(true)}
        aria-label={`Your order, ${count} item${count === 1 ? '' : 's'}`}
      >
        <BagIcon />
        <span className="tabbar__total">{count ? `$${total.toFixed(2)}` : 'Order'}</span>
        <CartCount count={count} />
      </button>
    </nav>
  )
}
