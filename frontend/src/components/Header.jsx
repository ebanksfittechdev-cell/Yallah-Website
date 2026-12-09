import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Logo from './Logo.jsx'
import { BagIcon, SearchIcon } from './Icons.jsx'
import { useOrder, useUi } from '../state/contexts.js'
import './Header.css'

export function CartCount({ count }) {
  return (
    <AnimatePresence initial={false}>
      {count > 0 && (
        <motion.span
          key={count}
          className="cart-count"
          initial={{ scale: 0.3, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.3, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 600, damping: 18 }}
        >
          {count}
        </motion.span>
      )}
    </AnimatePresence>
  )
}

export default function Header() {
  const { count } = useOrder()
  const { setPaletteOpen, setDrawerOpen, registerCartTarget } = useUi()
  const [scrolled, setScrolled] = useState(false)
  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'header--solid' : ''}`}>
      <div className="header__inner container">
        <a className="header__brand" href="#top" aria-label="Yallah Express, back to top">
          <Logo size={38} animated={false} title="" />
          <span>
            <b>Yallah</b>
            <small>Middle Eastern Express</small>
          </span>
        </a>

        <nav className="header__nav" aria-label="Page">
          <a href="#menu">Menu</a>
          <a href="#family">Family combos</a>
          <a href="#visit">Visit</a>
        </nav>

        <div className="header__actions">
          <button className="header__search" onClick={() => setPaletteOpen(true)} aria-label="Search the menu">
            <SearchIcon />
            <span>Search menu</span>
            <kbd className="kbd">{isMac ? '⌘' : 'Ctrl'}</kbd>
            <kbd className="kbd">K</kbd>
          </button>
          <button
            ref={registerCartTarget}
            className="header__bag btn btn-fire btn-sm"
            onClick={() => setDrawerOpen(true)}
            aria-label={`Your order, ${count} item${count === 1 ? '' : 's'}`}
          >
            <BagIcon />
            <span className="header__bag-label">Order</span>
            <CartCount count={count} />
          </button>
        </div>
      </div>
    </header>
  )
}
