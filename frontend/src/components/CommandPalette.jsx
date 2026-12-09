import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Art from './Art.jsx'
import { ArrowIcon, BagIcon, PhoneIcon, PinIcon, SearchIcon } from './Icons.jsx'
import { minPrice } from '../lib/menuData.js'
import { money } from '../lib/format.js'
import { useDialog } from '../lib/useDialog.js'
import { useMenu, useUi } from '../state/contexts.js'
import './CommandPalette.css'

const HINTS = ['shawarma', 'falafel', 'kabob', 'vegetarian', 'under 10', 'shrimp']

function Palette({ onClose }) {
  const ref = useDialog(true, onClose)
  const { openItem, setDrawerOpen } = useUi()
  const menu = useMenu()
  // Featured items, skipping any id that no longer exists.
  const popular = useMemo(() => menu.derived.featuredIds.map(menu.getItem).filter(Boolean), [menu])
  const [query, setQuery] = useState('')
  const [cursor, setCursor] = useState(0)
  const listRef = useRef(null)

  const rows = useMemo(() => {
    const q = query.trim()
    // "under 10" / "< 10" price queries
    const price = q.match(/^(?:under|<|below)\s*\$?(\d+(?:\.\d+)?)$/i)
    if (price) {
      const max = Number(price[1])
      return menu.items.order
        .map(menu.getItem)
        .filter((item) => minPrice(item) != null && minPrice(item) <= max)
        .sort((a, b) => minPrice(a) - minPrice(b))
        .slice(0, 12)
        .map((item) => ({ type: 'item', item, section: menu.getSection(item.section) }))
    }
    if (q) return menu.search(q).map((e) => ({ type: 'item', ...e }))
    return [
      ...popular.map((item) => ({ type: 'item', item, section: menu.getSection(item.section) })),
      { type: 'action', id: 'order', label: 'View your order', icon: BagIcon, run: () => setDrawerOpen(true) },
      { type: 'action', id: 'call', label: `Call ${menu.info.phone}`, icon: PhoneIcon, href: menu.info.phoneHref },
      { type: 'action', id: 'map', label: 'Get directions', icon: PinIcon, href: menu.info.mapsHref },
    ]
  }, [query, setDrawerOpen, menu, popular])

  const safeCursor = Math.min(cursor, Math.max(0, rows.length - 1))

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${safeCursor}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [safeCursor])

  const run = (row) => {
    if (!row) return
    if (row.type === 'item') {
      openItem(row.item.id)
      return
    }
    onClose()
    if (row.run) row.run()
    else if (row.href) window.open(row.href, row.href.startsWith('tel:') ? '_self' : '_blank', 'noopener')
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setCursor((c) => (Math.min(c, rows.length - 1) + 1) % rows.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setCursor((c) => (Math.min(c, rows.length - 1) - 1 + rows.length) % rows.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      run(rows[safeCursor])
    }
  }

  return (
    <div className="palette-root">
      <motion.div className="palette-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        ref={ref}
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label="Search the menu"
        initial={{ opacity: 0, y: -16, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 500, damping: 36 }}
      >
        <div className="palette__input">
          <SearchIcon />
          <input
            data-autofocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setCursor(0)
            }}
            onKeyDown={onKeyDown}
            placeholder="Search shawarma, falafel, “under 10”…"
            aria-label="Search the menu"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={rows.length ? `palette-row-${safeCursor}` : undefined}
            autoComplete="off"
            spellCheck="false"
          />
          <kbd className="kbd" onClick={onClose}>
            Esc
          </kbd>
        </div>

        {!query && (
          <div className="palette__hints">
            {HINTS.map((h) => (
              <button key={h} onClick={() => setQuery(h)}>
                {h}
              </button>
            ))}
          </div>
        )}

        <ul id="palette-list" ref={listRef} className="palette__list" role="listbox">
          {!query && <li className="palette__group">Popular</li>}
          {rows.length === 0 && (
            <li className="palette__empty">
              Nothing called “{query}” on the menu. Try “kabob” or “veg”.
            </li>
          )}
          {rows.map((row, i) => {
            const on = i === safeCursor
            const common = {
              id: `palette-row-${i}`,
              'data-index': i,
              role: 'option',
              'aria-selected': on,
              className: `palette__row ${on ? 'palette__row--on' : ''}`,
              onMouseMove: () => setCursor(i),
              onClick: () => run(row),
            }
            if (row.type === 'action') {
              const Icon = row.icon
              return (
                <li key={row.id} {...common}>
                  {i === popular.length && !query && <span className="palette__sep" aria-hidden="true" />}
                  <span className="palette__icon">
                    <Icon />
                  </span>
                  <span className="palette__name">{row.label}</span>
                  <ArrowIcon className="palette__go" />
                </li>
              )
            }
            return (
              <li key={row.item.id} {...common}>
                <span className="palette__thumb">
                  <Art kind={row.item.art} seed={row.item.id} tags={row.item.tags} />
                </span>
                <span className="palette__text">
                  <span className="palette__name">{row.item.name}</span>
                  <small>{row.section.title}</small>
                </span>
                <span className="palette__price">
                  {row.item.prices.length > 1 && row.item.prices[0].price != null ? 'from ' : ''}
                  {money(row.item.prices[0].price)}
                </span>
              </li>
            )
          })}
        </ul>

        <footer className="palette__foot">
          <span>
            <kbd className="kbd">↑</kbd>
            <kbd className="kbd">↓</kbd> move
          </span>
          <span>
            <kbd className="kbd">↵</kbd> open
          </span>
        </footer>
      </motion.div>
    </div>
  )
}

export default function CommandPalette() {
  const { paletteOpen, setPaletteOpen } = useUi()

  // Ctrl/⌘+K anywhere, or "/" when not typing.
  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      } else if (e.key === '/' && !typing) {
        e.preventDefault()
        setPaletteOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setPaletteOpen])

  return <AnimatePresence>{paletteOpen && <Palette onClose={() => setPaletteOpen(false)} />}</AnimatePresence>
}
