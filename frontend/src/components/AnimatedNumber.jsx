import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'

const fmt = (n, prefix) => `${prefix}${n.toFixed(2)}`

/**
 * A number that rolls to its value: counts up the first time it scrolls into
 * view, then tweens between values when it changes.
 */
export default function AnimatedNumber({ value, prefix = '$', className = '', countUp = true }) {
  const ref = useRef(null)
  const shown = useRef(countUp ? 0 : value)
  const inView = useInView(ref, { once: true, margin: '-20px' })
  const reduced = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (!inView || reduced) {
      if (reduced || !countUp) {
        shown.current = value
        el.textContent = fmt(value, prefix)
      }
      return undefined
    }
    const controls = animate(shown.current, value, {
      duration: shown.current === 0 ? 0.9 : 0.45,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        shown.current = v
        el.textContent = fmt(v, prefix)
      },
    })
    return () => controls.stop()
  }, [value, inView, reduced, prefix, countUp])

  return (
    <span ref={ref} className={className} aria-label={fmt(value, prefix)}>
      {fmt(countUp && !reduced ? 0 : value, prefix)}
    </span>
  )
}
