import { motion } from 'motion/react'
import EmberCanvas from './EmberCanvas.jsx'
import Logo from './Logo.jsx'
import OpenStatus from './OpenStatus.jsx'
import { ClockIcon, ExternalIcon, FacebookIcon, InstagramIcon, PhoneIcon, PinIcon, UsersIcon } from './Icons.jsx'
import { formatClock } from '../lib/hours.js'
import { useOpenStatus } from '../lib/useOpenStatus.js'
import { useMenu } from '../state/contexts.js'
import './InfoSection.css'

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
}

const YEAR = new Date().getFullYear()

// Show the week starting Monday, like a shop door sign.
const WEEK = [1, 2, 3, 4, 5, 6, 0]

export function InfoSection() {
  const { info } = useMenu()
  const { today } = useOpenStatus()
  return (
    <section id="visit" className="info" aria-labelledby="visit-title">
      <div className="container">
        <motion.div className="info__head" {...reveal} transition={{ duration: 0.7 }}>
          <p className="eyebrow">Come hungry</p>
          <h2 id="visit-title">
            Visit <span className="flame-text">Yallah</span>
          </h2>
        </motion.div>

        <div className="info__grid">
          <motion.article className="info__card info__card--hours" {...reveal} transition={{ duration: 0.7, delay: 0.05 }}>
            <h3>
              <ClockIcon /> Hours
            </h3>
            <OpenStatus />
            <table className="hours">
              <tbody>
                {WEEK.map((d) => {
                  const h = info.hours[d]
                  return (
                    <tr key={d} className={d === today ? 'hours__today' : ''} aria-current={d === today ? 'date' : undefined}>
                      <th scope="row">{h.day}</th>
                      <td>{h.open == null ? 'Closed' : `${formatClock(h.open)} – ${formatClock(h.close)}`}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </motion.article>

          <motion.article className="info__card" {...reveal} transition={{ duration: 0.7, delay: 0.1 }}>
            <h3>
              <PinIcon /> Find us
            </h3>
            <address>
              {info.address.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
            <div className="info__actions">
              <a className="btn btn-sm" href={info.mapsHref} target="_blank" rel="noopener noreferrer">
                Directions <ExternalIcon />
              </a>
              <a className="btn btn-sm btn-fire" href={info.phoneHref}>
                <PhoneIcon /> {info.phone}
              </a>
            </div>
            <p className="info__small">Carry out, or delivery through {info.delivery.join(', ')}.</p>
          </motion.article>

          <motion.article className="info__card info__card--cater" {...reveal} transition={{ duration: 0.7, delay: 0.15 }}>
            <EmberCanvas className="info__embers" density={1.4} />
            <Logo size={70} className="info__logo" />
            <h3 className="info__cater">We cater</h3>
            <p>Party, office or family gathering, call us to set it up. Family combos and Bite Boxes are a great start.</p>
            <div className="info__actions">
              <a className="btn btn-sm btn-fire" href={info.phoneHref}>
                <UsersIcon /> Plan catering
              </a>
              <span className="halal">Halal</span>
            </div>
          </motion.article>

          <motion.article className="info__card" {...reveal} transition={{ duration: 0.7, delay: 0.2 }}>
            <h3>Follow along</h3>
            <a className="social" href={info.instagram.href} target="_blank" rel="noopener noreferrer">
              <InstagramIcon />
              <span>
                <b>@{info.instagram.handle}</b>
                <small>Instagram</small>
              </span>
            </a>
            <a className="social" href={info.facebook.href} target="_blank" rel="noopener noreferrer">
              <FacebookIcon />
              <span>
                <b>{info.facebook.handle}</b>
                <small>Facebook</small>
              </span>
            </a>
            <a className="social" href={info.orderOnline} target="_blank" rel="noopener noreferrer">
              <ExternalIcon />
              <span>
                <b>{info.orderOnlineLabel}</b>
                <small>Order online</small>
              </span>
            </a>
          </motion.article>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span className="footer__word" aria-hidden="true">
          YALLAH
        </span>
        <p>© {YEAR} Yallah Express. All rights reserved.</p>
        <p className="footer__small">Prices before tax and may change. Ask about allergens when you order.</p>
      </div>
    </footer>
  )
}
