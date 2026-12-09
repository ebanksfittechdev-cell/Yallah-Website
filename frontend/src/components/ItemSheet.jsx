import { useRef, useState } from 'react'
import { AnimatePresence, motion, useDragControls } from 'motion/react'
import Art from './Art.jsx'
import AnimatedNumber from './AnimatedNumber.jsx'
import { CheckIcon, CloseIcon, MinusIcon, PhoneIcon, PlusIcon } from './Icons.jsx'
import { buildLine, defaultPicks, unitPrice, visibleGroups } from '../lib/order.js'
import { money } from '../lib/format.js'
import { useDialog } from '../lib/useDialog.js'
import { MOBILE, useMediaQuery } from '../lib/useMediaQuery.js'
import { useMenu, useOrder, useUi } from '../state/contexts.js'
import './ItemSheet.css'

function Sheet({ item, section, allGroups, onClose }) {
  const mobile = useMediaQuery(MOBILE)
  const dialogRef = useDialog(true, onClose)
  const drag = useDragControls()
  const addRef = useRef(null)
  const { add } = useOrder()
  const { flyToCart, announce } = useUi()
  const { info } = useMenu()

  const [sizeIndex, setSizeIndex] = useState(() => Math.max(0, item.prices.findIndex((p) => p.price != null)))
  const [picks, setPicks] = useState(() => defaultPicks(allGroups))
  const [qty, setQty] = useState(1)

  const groups = visibleGroups(allGroups, picks)
  const unit = unitPrice(item, allGroups, sizeIndex, picks)

  const toggle = (g, c) =>
    setPicks((p) => {
      if (g.type === 'single') return { ...p, [g.id]: c.id }
      const cur = p[g.id] ?? []
      return { ...p, [g.id]: cur.includes(c.id) ? cur.filter((x) => x !== c.id) : [...cur, c.id] }
    })

  const addToOrder = () => {
    const line = buildLine(item, allGroups, sizeIndex, picks, qty)
    add(line)
    flyToCart(addRef.current?.getBoundingClientRect())
    announce(`Added ${qty} ${line.name} to your order`)
    onClose()
  }

  return (
    <div className="sheet-root">
      <motion.div
        className="sheet-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        tabIndex={-1}
        className="sheet"
        initial={mobile ? { y: '100%' } : { opacity: 0, scale: 0.94, y: 20 }}
        animate={mobile ? { y: 0 } : { opacity: 1, scale: 1, y: 0 }}
        exit={mobile ? { y: '100%' } : { opacity: 0, scale: 0.96, y: 10 }}
        transition={{ type: 'spring', stiffness: 380, damping: 36 }}
        drag={mobile ? 'y' : false}
        dragControls={drag}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.7 }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 110 || info.velocity.y > 600) onClose()
        }}
      >
        <div className="sheet__media" onPointerDown={(e) => mobile && drag.start(e)}>
          {mobile && <span className="sheet__handle" aria-hidden="true" />}
          <motion.div className="sheet__art" layoutId={mobile ? undefined : `art-${item.id}`}>
            <Art kind={item.art} seed={item.id} tags={item.tags} word={item.name} big />
          </motion.div>
        </div>

        <button className="sheet__close" onClick={onClose} aria-label="Close">
          <CloseIcon />
        </button>

        <div className="sheet__body">
          <p className="eyebrow">{section.title}</p>
          <h2 id="sheet-title" className="sheet__title">
            {item.name}
          </h2>
          {item.desc && <p className="sheet__desc">{item.desc}</p>}
          {section.note && section.note !== item.desc && <p className="sheet__note">{section.note}</p>}

          {item.prices.length > 1 && (
            <fieldset className="opt">
              <legend>Size</legend>
              <div className="seg">
                {item.prices.map((p, i) => (
                  <button
                    key={p.label}
                    type="button"
                    className={`seg__btn ${i === sizeIndex ? 'seg__btn--on' : ''}`}
                    aria-pressed={i === sizeIndex}
                    disabled={p.price == null}
                    onClick={() => setSizeIndex(i)}
                  >
                    {i === sizeIndex && <motion.span layoutId="seg-pill" className="seg__pill" />}
                    <span className="seg__label">{p.label}</span>
                    <span className="seg__price">{money(p.price)}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          <AnimatePresence initial={false}>
            {groups.map((g) => (
              <motion.fieldset
                key={g.id}
                className="opt"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <legend>
                  {g.label}
                  <small>{g.type === 'single' ? 'Pick one' : 'Optional'}</small>
                </legend>
                <div className="pills">
                  {g.choices.map((c) => {
                    const on = g.type === 'single' ? picks[g.id] === c.id : (picks[g.id] ?? []).includes(c.id)
                    return (
                      <button
                        key={c.id}
                        type="button"
                        role={g.type === 'single' ? 'radio' : 'checkbox'}
                        aria-checked={on}
                        className={`pill ${on ? 'pill--on' : ''}`}
                        onClick={() => toggle(g, c)}
                      >
                        <span className="pill__tick">{on && <CheckIcon />}</span>
                        {c.label}
                        {c.price > 0 && <span className="pill__price">+{money(c.price)}</span>}
                      </button>
                    )
                  })}
                </div>
              </motion.fieldset>
            ))}
          </AnimatePresence>
        </div>

        <footer className="sheet__foot">
          {unit == null ? (
            <>
              <p className="sheet__ask">Price isn’t listed online. Give us a call.</p>
              <a className="btn btn-fire" href={info.phoneHref}>
                <PhoneIcon /> Call {info.phone}
              </a>
            </>
          ) : (
            <>
              <div className="stepper" role="group" aria-label="Quantity">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" disabled={qty <= 1}>
                  <MinusIcon />
                </button>
                <span aria-live="polite">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="Increase quantity">
                  <PlusIcon />
                </button>
              </div>
              <button ref={addRef} className="btn btn-fire sheet__add" onClick={addToOrder} data-autofocus>
                Add to order
                <AnimatedNumber value={unit * qty} countUp={false} className="sheet__total" />
              </button>
            </>
          )}
        </footer>
      </motion.div>
    </div>
  )
}

export default function ItemSheet() {
  const { activeItemId, closeItem } = useUi()
  const { getItem, getSection, groupsFor } = useMenu()
  const item = activeItemId ? getItem(activeItemId) : null
  return (
    <AnimatePresence>
      {item && (
        <Sheet
          key={item.id}
          item={item}
          section={getSection(item.section)}
          allGroups={groupsFor(item.id)}
          onClose={closeItem}
        />
      )}
    </AnimatePresence>
  )
}
