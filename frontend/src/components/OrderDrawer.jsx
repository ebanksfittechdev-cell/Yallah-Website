import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import AnimatedNumber from './AnimatedNumber.jsx'
import Art from './Art.jsx'
import { BagIcon, CheckIcon, CloseIcon, CopyIcon, ExternalIcon, MinusIcon, PhoneIcon, PlusIcon, TrashIcon } from './Icons.jsx'
import { useDialog } from '../lib/useDialog.js'
import { MOBILE, useMediaQuery } from '../lib/useMediaQuery.js'
import { orderText, useMenu, useOrder, useUi } from '../state/contexts.js'
import './OrderDrawer.css'

function Drawer({ onClose }) {
  const ref = useDialog(true, onClose)
  const mobile = useMediaQuery(MOBILE)
  const { lines, total, count, changeQty, remove, clear } = useOrder()
  const { announce } = useUi()
  const { getItem, info } = useMenu()
  const [copied, setCopied] = useState(false)
  const [confirmClear, setConfirmClear] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(orderText(lines, total))
      setCopied(true)
      announce('Order copied to clipboard')
      setTimeout(() => setCopied(false), 1800)
    } catch {
      announce('Could not copy. Your browser blocked clipboard access.')
    }
  }

  const from = mobile ? { y: '100%' } : { x: '100%' }
  const to = mobile ? { y: 0 } : { x: 0 }

  return (
    <div className="drawer-root">
      <motion.div className="drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.aside
        ref={ref}
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        initial={from}
        animate={to}
        exit={from}
        transition={{ type: 'spring', stiffness: 360, damping: 38 }}
      >
        <header className="drawer__head">
          <div>
            <h2 id="drawer-title">Your order</h2>
            <p>
              {count} item{count === 1 ? '' : 's'}
            </p>
          </div>
          <button className="drawer__close" onClick={onClose} aria-label="Close order">
            <CloseIcon />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="drawer__empty">
            <span className="drawer__empty-icon">
              <BagIcon />
            </span>
            <h3>Nothing here yet</h3>
            <p>Tap the + on anything that looks good and it’ll show up here.</p>
            <button className="btn btn-fire" onClick={onClose} data-autofocus>
              Browse the menu
            </button>
          </div>
        ) : (
          <>
            <ul className="drawer__lines">
              <AnimatePresence initial={false}>
                {lines.map((l) => {
                  const item = getItem(l.itemId)
                  return (
                    <motion.li
                      key={l.key}
                      layout
                      className="line"
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -60, height: 0, marginBottom: 0, paddingTop: 0, paddingBottom: 0 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                    >
                      <span className="line__thumb">
                        <Art kind={item?.art} seed={l.itemId} tags={item?.tags} />
                      </span>
                      <div className="line__info">
                        <strong>{l.name}</strong>
                        {(l.size || l.choices.length > 0) && (
                          <small>{[l.size, ...l.choices].filter(Boolean).join(' · ')}</small>
                        )}
                        <div className="line__row">
                          <div className="stepper stepper--sm" role="group" aria-label={`Quantity of ${l.name}`}>
                            <button onClick={() => changeQty(l.key, -1)} aria-label={l.qty === 1 ? `Remove ${l.name}` : 'Decrease quantity'}>
                              {l.qty === 1 ? <TrashIcon /> : <MinusIcon />}
                            </button>
                            <span>{l.qty}</span>
                            <button onClick={() => changeQty(l.key, 1)} aria-label="Increase quantity">
                              <PlusIcon />
                            </button>
                          </div>
                          <span className="line__price">${(l.unit * l.qty).toFixed(2)}</span>
                        </div>
                      </div>
                      <button className="line__remove" onClick={() => remove(l.key)} aria-label={`Remove ${l.name}`}>
                        <CloseIcon />
                      </button>
                    </motion.li>
                  )
                })}
              </AnimatePresence>
            </ul>

            <footer className="drawer__foot">
              <div className="drawer__total">
                <span>Total before tax</span>
                <AnimatedNumber value={total} countUp={false} />
              </div>
              <p className="drawer__fine">
                This list helps you order. Call it in or order online. Nothing is charged here.
              </p>
              <div className="drawer__actions">
                <a className="btn btn-fire" href={info.phoneHref}>
                  <PhoneIcon /> Call {info.phone}
                </a>
                <a className="btn" href={info.orderOnline} target="_blank" rel="noopener noreferrer">
                  Order online <ExternalIcon />
                </a>
              </div>
              <div className="drawer__minor">
                <button onClick={copy}>
                  {copied ? <CheckIcon /> : <CopyIcon />} {copied ? 'Copied!' : 'Copy order'}
                </button>
                {confirmClear ? (
                  <button
                    className="drawer__danger"
                    onClick={() => {
                      clear()
                      setConfirmClear(false)
                      announce('Order cleared')
                    }}
                  >
                    <TrashIcon /> Tap again to clear
                  </button>
                ) : (
                  <button onClick={() => setConfirmClear(true)}>
                    <TrashIcon /> Clear
                  </button>
                )}
              </div>
            </footer>
          </>
        )}
      </motion.aside>
    </div>
  )
}

export default function OrderDrawer() {
  const { drawerOpen, setDrawerOpen } = useUi()
  return <AnimatePresence>{drawerOpen && <Drawer onClose={() => setDrawerOpen(false)} />}</AnimatePresence>
}
