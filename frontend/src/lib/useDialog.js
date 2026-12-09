import { useEffect, useRef } from 'react'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

let lockCount = 0

/**
 * Modal plumbing: traps Tab inside `ref`, closes on Escape, locks page scroll,
 * and gives focus back to whatever had it before when the dialog closes.
 */
export function useDialog(open, onClose) {
  const ref = useRef(null)
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  })

  useEffect(() => {
    if (!open) return undefined
    const previous = document.activeElement

    lockCount++
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.documentElement.style.setProperty('--scrollbar-comp', `${scrollbar}px`)
    document.documentElement.classList.add('scroll-locked')

    const focusFirst = () => {
      const root = ref.current
      if (!root || root.contains(document.activeElement)) return
      const auto = root.querySelector('[data-autofocus]')
      ;(auto ?? root.querySelector(FOCUSABLE) ?? root).focus({ preventScroll: true })
    }
    const raf = requestAnimationFrame(focusFirst)

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onCloseRef.current?.()
        return
      }
      if (e.key !== 'Tab' || !ref.current) return
      const nodes = [...ref.current.querySelectorAll(FOCUSABLE)].filter((n) => n.offsetParent !== null)
      if (!nodes.length) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey, true)

    const root = ref.current
    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('keydown', onKey, true)
      lockCount--
      if (!lockCount) document.documentElement.classList.remove('scroll-locked')
      // Hand focus back, unless another dialog (e.g. search -> item) has already taken it.
      const active = document.activeElement
      const focusIsFree = !active || active === document.body || root?.contains(active)
      if (focusIsFree && previous instanceof HTMLElement && document.contains(previous)) {
        previous.focus({ preventScroll: true })
      }
    }
  }, [open])

  return ref
}
