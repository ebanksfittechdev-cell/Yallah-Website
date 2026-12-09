import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

/**
 * Rising embers drawn on a canvas. Particles drift up with a little turbulence
 * and get nudged away from the pointer. Pauses while off-screen or the tab is hidden.
 */
export default function EmberCanvas({ density = 1, className = '' }) {
  const canvasRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return undefined
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let width = 0
    let height = 0
    let dpr = 1
    let raf = 0
    let running = false
    let visible = true
    let last = performance.now()
    const pointer = { x: -9999, y: -9999, active: false }
    const particles = []

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const target = () => Math.round(((width * height) / 9000) * density)

    const spawn = (fromBottom = true) => ({
      x: Math.random() * width,
      y: fromBottom ? height + Math.random() * 40 : Math.random() * height,
      vx: (Math.random() - 0.5) * 12,
      vy: -(18 + Math.random() * 55),
      r: 0.6 + Math.random() * 2.2,
      life: 0,
      ttl: 4 + Math.random() * 6,
      hue: 8 + Math.random() * 38,
      seed: Math.random() * 1000,
    })

    const step = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      ctx.clearRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'lighter'

      const want = target()
      while (particles.length < want) particles.push(spawn(particles.length > want * 0.5))

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.life += dt
        const t = p.life / p.ttl
        if (t >= 1 || p.y < -20) {
          if (particles.length > want) particles.splice(i, 1)
          else particles[i] = spawn()
          continue
        }

        // Turbulence: cheap layered sines.
        const sway = Math.sin(p.seed + now * 0.0013) + Math.sin(p.seed * 1.7 + now * 0.0021) * 0.5
        p.vx += sway * 9 * dt

        if (pointer.active) {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const d2 = dx * dx + dy * dy
          if (d2 < 22000) {
            const f = (1 - d2 / 22000) * 420 * dt
            const d = Math.sqrt(d2) || 1
            p.vx += (dx / d) * f
            p.vy += (dy / d) * f
          }
        }

        p.vx *= 0.985
        p.vy = p.vy * 0.995 - 4 * dt
        p.x += p.vx * dt
        p.y += p.vy * dt

        const fade = t < 0.15 ? t / 0.15 : 1 - (t - 0.15) / 0.85
        const twinkle = 0.75 + Math.sin(p.seed + now * 0.012) * 0.25
        const alpha = Math.max(0, fade * twinkle)
        const r = p.r * (1 - t * 0.5)

        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 6)
        g.addColorStop(0, `hsla(${p.hue + 15}, 100%, 75%, ${alpha})`)
        g.addColorStop(0.25, `hsla(${p.hue}, 100%, 55%, ${alpha * 0.6})`)
        g.addColorStop(1, `hsla(${p.hue}, 100%, 45%, 0)`)
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(p.x, p.y, r * 6, 0, Math.PI * 2)
        ctx.fill()
      }

      if (running) raf = requestAnimationFrame(step)
    }

    const start = () => {
      if (running || !visible || document.hidden) return
      running = true
      last = performance.now()
      raf = requestAnimationFrame(step)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
      else stop()
    })
    io.observe(canvas)

    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.active = pointer.y > -50 && pointer.y < rect.height + 50
    }
    const onLeave = () => (pointer.active = false)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)

    start()

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [reduced, density])

  if (reduced) return null
  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
