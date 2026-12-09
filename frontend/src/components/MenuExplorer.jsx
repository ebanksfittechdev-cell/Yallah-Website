import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import MenuSection from './MenuSection.jsx'
import Toolbar from './Toolbar.jsx'
import { minPrice } from '../lib/menuData.js'
import { useMenu } from '../state/contexts.js'

// maxPrice: null means "no limit".
const NO_FILTERS = { protein: 'all', spicy: false, maxPrice: null }

const matches = (item, f) => {
  if (f.protein !== 'all' && !item.tags.includes(f.protein)) return false
  if (f.spicy && !item.tags.includes('spicy')) return false
  if (f.maxPrice != null) {
    const p = minPrice(item)
    if (p == null || p > f.maxPrice) return false
  }
  return true
}

function Skeleton() {
  return (
    <div className="explorer__skeleton" aria-busy="true" aria-label="Loading menu">
      <span className="skel skel--title" />
      <div className="msec__grid">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} className="skel skel--card" />
        ))}
      </div>
    </div>
  )
}

export default function MenuExplorer() {
  const menu = useMenu()
  const [filters, setFilters] = useState(NO_FILTERS)
  const [active, setActive] = useState(null)
  const jumping = useRef(null)

  const visible = useMemo(
    () =>
      menu.sections.order
        .map((id) => ({ section: menu.getSection(id), items: menu.itemsIn(id).filter((i) => matches(i, filters)) }))
        .filter((s) => s.items.length > 0),
    [menu, filters],
  )
  const resultCount = visible.reduce((n, s) => n + s.items.length, 0)

  // Scroll spy: the active section is the last one whose top has passed under the toolbar.
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      if (jumping.current) return
      const styles = getComputedStyle(document.documentElement)
      const offset = parseFloat(styles.getPropertyValue('--header-h')) + parseFloat(styles.getPropertyValue('--toolbar-h')) + 40
      let current = visible[0]?.section.id ?? null
      for (const { section } of visible) {
        const el = document.getElementById(section.id)
        if (el && el.getBoundingClientRect().top <= offset) current = section.id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [visible])

  const onJump = useCallback((id) => {
    setActive(id)
    clearTimeout(jumping.current)
    jumping.current = setTimeout(() => (jumping.current = null), 900)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  let body
  if (menu.status === 'loading') {
    body = <Skeleton key="loading" />
  } else if (menu.status === 'error') {
    body = (
      <div key="error" className="explorer__empty">
        <h2>The menu didn’t load</h2>
        <p>Refresh the page, or call us and we’ll read it to you.</p>
        <a className="btn btn-fire" href={menu.info.phoneHref}>
          Call {menu.info.phone}
        </a>
      </div>
    )
  } else if (visible.length === 0) {
    body = (
      <motion.div
        key="empty"
        className="explorer__empty"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
      >
        <h2>Nothing matches that combo</h2>
        <p>Try loosening a filter.</p>
        <button className="btn btn-fire" onClick={() => setFilters(NO_FILTERS)}>
          Show everything
        </button>
      </motion.div>
    )
  } else {
    body = (
      <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        {visible.map(({ section, items }) => (
          <MenuSection
            key={section.id}
            section={section}
            items={items}
            number={menu.sections.order.indexOf(section.id) + 1}
          />
        ))}
      </motion.div>
    )
  }

  return (
    <div id="menu" className="explorer">
      <Toolbar
        sections={visible.map((v) => v.section)}
        active={active}
        onJump={onJump}
        filters={filters}
        setFilters={setFilters}
        resetFilters={() => setFilters(NO_FILTERS)}
        priceCeiling={menu.derived.priceCeiling}
        resultCount={resultCount}
      />
      <div className="container">
        <AnimatePresence mode="wait">{body}</AnimatePresence>
      </div>
    </div>
  )
}
