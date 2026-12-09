import { useCallback, useMemo, useRef, useState } from 'react'
import { UiContext } from './contexts.js'

export function UiProvider({ children }) {
  const [activeItemId, setActiveItemId] = useState(null)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const [flights, setFlights] = useState([])
  const cartTargets = useRef(new Set())

  const registerCartTarget = useCallback((el) => {
    if (!el) return undefined
    cartTargets.current.add(el)
    return () => cartTargets.current.delete(el)
  }, [])

  // Launch a little ember from `fromRect` to whichever cart button is visible.
  const flyToCart = useCallback((fromRect) => {
    const target = [...cartTargets.current]
      .map((el) => el.getBoundingClientRect())
      .find((r) => r.width > 0 && r.height > 0)
    if (!fromRect || !target) return
    const id = Math.random().toString(36).slice(2)
    setFlights((f) => [
      ...f,
      {
        id,
        from: { x: fromRect.left + fromRect.width / 2, y: fromRect.top + fromRect.height / 2 },
        to: { x: target.left + target.width / 2, y: target.top + target.height / 2 },
      },
    ])
  }, [])

  const endFlight = useCallback((id) => setFlights((f) => f.filter((x) => x.id !== id)), [])

  const announce = useCallback((msg) => {
    // Reset first so repeating the same message is still read out.
    setAnnouncement('')
    requestAnimationFrame(() => setAnnouncement(msg))
  }, [])

  const value = useMemo(
    () => ({
      activeItemId,
      openItem: (id) => {
        setPaletteOpen(false)
        setActiveItemId(id)
      },
      closeItem: () => setActiveItemId(null),
      paletteOpen,
      setPaletteOpen,
      drawerOpen,
      setDrawerOpen,
      registerCartTarget,
      flyToCart,
      flights,
      endFlight,
      announcement,
      announce,
    }),
    [activeItemId, paletteOpen, drawerOpen, registerCartTarget, flyToCart, flights, endFlight, announcement, announce],
  )

  return <UiContext.Provider value={value}>{children}</UiContext.Provider>
}
