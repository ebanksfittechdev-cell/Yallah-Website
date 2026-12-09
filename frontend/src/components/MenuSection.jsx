import { AnimatePresence, motion } from 'motion/react'
import ItemCard from './ItemCard.jsx'
import ComboFinder from './ComboFinder.jsx'
import { money } from '../lib/format.js'
import { useMenu } from '../state/contexts.js'
import './MenuSection.css'

/** Short hints for section-wide upgrades, e.g. "Make it spicy +$1.00". */
function upgradeHints(groups) {
  const hints = []
  for (const g of groups) {
    const paid = g.choices.filter((c) => c.price > 0)
    if (!paid.length) continue
    if (paid.length > 2) {
      hints.push(`${g.label} from ${money(Math.min(...paid.map((c) => c.price)))}`)
    } else {
      const uniq = new Map(paid.map((c) => [c.price, c]))
      for (const c of uniq.values()) {
        const label = paid.length > 1 && uniq.size === 1 ? g.label : c.label
        hints.push(`${label} +${money(c.price)}`)
      }
    }
  }
  return hints
}

export default function MenuSection({ section, items, number }) {
  const { sectionGroups, derived, getItem } = useMenu()
  const hints = upgradeHints(sectionGroups(section.id))
  const hasCombos = derived.comboIds.some((id) => getItem(id).section === section.id)
  return (
    <section id={section.id} data-section={section.id} className="msec" aria-labelledby={`${section.id}-title`}>
      <header className="msec__head">
        <motion.span
          className="msec__num"
          aria-hidden="true"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {String(number).padStart(2, '0')}
        </motion.span>
        {/* The parent watches the viewport: a fully clipped element never counts as "in view". */}
        <motion.div className="msec__titles" initial="hidden" whileInView="shown" viewport={{ once: true, margin: '-40px' }}>
          {section.kicker && <p className="eyebrow">{section.kicker}</p>}
          <motion.h2
            id={`${section.id}-title`}
            className="msec__title"
            variants={{ hidden: { clipPath: 'inset(0 100% 0 0)' }, shown: { clipPath: 'inset(0 0% 0 0)' } }}
            transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
          >
            <span>{section.title}</span>
          </motion.h2>
          {section.note && <p className="msec__note">{section.note}</p>}
          {hints.length > 0 && (
            <ul className="msec__hints">
              {hints.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}
        </motion.div>
      </header>

      <ul className={`msec__grid ${items.length === 1 ? 'msec__grid--solo' : ''}`}>
        <AnimatePresence mode="popLayout">
          {items.map((item, i) => (
            <ItemCard key={item.id} item={item} index={i} />
          ))}
        </AnimatePresence>
      </ul>

      {hasCombos && <ComboFinder />}
    </section>
  )
}
