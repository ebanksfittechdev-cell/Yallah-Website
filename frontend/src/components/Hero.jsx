import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import EmberCanvas from './EmberCanvas.jsx'
import Logo from './Logo.jsx'
import OpenStatus from './OpenStatus.jsx'
import { ArrowIcon, PhoneIcon, UsersIcon } from './Icons.jsx'
import { useMenu } from '../state/contexts.js'
import './Hero.css'

const WORD = 'YALLAH'

export default function Hero() {
  const { info } = useMenu()
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const logoY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 160])
  const logoScale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 0.8])
  const wordY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 90])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} className="hero" aria-labelledby="hero-title">
      <EmberCanvas className="hero__embers" />
      <div className="hero__glow" aria-hidden="true" />

      <motion.div className="hero__inner container" style={{ opacity: fade }}>
        <motion.div
          style={{ y: logoY, scale: logoScale }}
          initial={{ opacity: 0, y: 40, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <Logo size={190} className="hero__logo" />
        </motion.div>

        <motion.h1 id="hero-title" className="hero__title" style={{ y: wordY }} aria-label={`${info.name} ${info.tagline}`}>
          <span className="hero__word" aria-hidden="true">
            {WORD.split('').map((ch, i) => (
              <motion.span
                key={i}
                className="hero__letter"
                initial={{ opacity: 0, y: '0.6em', rotateX: -90 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: 0.35 + i * 0.07, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                {ch}
              </motion.span>
            ))}
          </span>
          <motion.span
            className="hero__tagline"
            aria-hidden="true"
            initial={{ opacity: 0, letterSpacing: '0.6em' }}
            animate={{ opacity: 1, letterSpacing: '0.28em' }}
            transition={{ delay: 0.9, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <i />
            {info.tagline}
            <i />
          </motion.span>
        </motion.h1>

        <motion.div
          className="hero__meta"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.8 }}
        >
          <OpenStatus />
          <span className="halal">Halal</span>
        </motion.div>

        <motion.div
          className="hero__cta"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
        >
          <a className="btn btn-fire" href="#menu">
            Explore the menu <ArrowIcon />
          </a>
          <a className="btn" href="#family">
            <UsersIcon /> Feeding a crowd?
          </a>
          <a className="btn btn-ghost" href={info.phoneHref}>
            <PhoneIcon /> {info.phone}
          </a>
        </motion.div>

        <motion.p
          className="hero__delivery"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
        >
          Carry out · Delivery on {info.delivery.join(' · ')}
        </motion.p>
      </motion.div>

      <a className="hero__scroll" href="#menu" aria-label="Scroll to menu">
        <span />
      </a>
    </section>
  )
}
