import { useEffect, useRef, useState } from 'react'

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, article.group'

const MAX_PUFFS = 42

export default function CinemaSpawnMistCursor() {
  const canvasRef = useRef(null)
  const modeRef = useRef('default')

  const [enabled, setEnabled] = useState(false)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)')
    const syncPointer = () => setEnabled(!mediaQuery.matches)
    syncPointer()

    const root = document.documentElement
    const syncTheme = () => setIsDark(root.classList.contains('dark'))
    syncTheme()

    const observer = new MutationObserver(syncTheme)
    observer.observe(root, { attributes: true, attributeFilter: ['class'] })

    mediaQuery.addEventListener('change', syncPointer)
    return () => {
      observer.disconnect()
      mediaQuery.removeEventListener('change', syncPointer)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let rafId = 0

    let lastSpawnX = -999
    let lastSpawnY = -999
    const puffs = []

    const dot = {
      x: -200,
      y: -200,
      targetX: -200,
      targetY: -200,
      visible: false,
      pressed: false,
      radius: 4.5,
      alpha: 0,
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    const spawnPuff = (x, y, isBurst = false) => {
      if (puffs.length >= MAX_PUFFS) puffs.shift()

      const boost =
        modeRef.current === 'card' ? 1.25 : modeRef.current === 'link' ? 1.12 : 1
      const spread = isBurst ? 34 : 22
      const angle = Math.random() * Math.PI * 2
      const dist = Math.random() * spread

      puffs.push({
        x: x + Math.cos(angle) * dist,
        y: y + Math.sin(angle) * dist,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -0.12 - Math.random() * 0.28,
        radius: (isBurst ? 18 : 12) + Math.random() * 22 * boost,
        grow: 0.14 + Math.random() * 0.18,
        age: 0,
        maxAge: (isBurst ? 55 : 42) + Math.random() * 32,
        peakAlpha: (isBurst ? 0.22 : 0.16) * boost,
      })
    }

    const onMove = (e) => {
      dot.targetX = e.clientX
      dot.targetY = e.clientY
      if (!dot.visible) {
        dot.x = e.clientX
        dot.y = e.clientY
        dot.visible = true
      }

      const target = e.target instanceof Element ? e.target.closest(INTERACTIVE_SELECTOR) : null
      modeRef.current = !target
        ? 'default'
        : target.matches('a, button, [role="button"], input, textarea, select')
          ? 'link'
          : 'card'

      const distFromLast = Math.hypot(e.clientX - lastSpawnX, e.clientY - lastSpawnY)
      if (distFromLast < 18) return

      lastSpawnX = e.clientX
      lastSpawnY = e.clientY

      const count = modeRef.current === 'card' ? 3 : 2
      for (let i = 0; i < count; i += 1) {
        spawnPuff(e.clientX, e.clientY, false)
      }
    }

    const onDown = (e) => {
      dot.pressed = true
      for (let i = 0; i < 6; i += 1) {
        spawnPuff(e.clientX, e.clientY, true)
      }
    }

    const onUp = () => {
      dot.pressed = false
    }

    const onOut = (e) => {
      if (!e.relatedTarget) dot.visible = false
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      // 1. Kabut spawn yang memudar & hilang
      for (let i = puffs.length - 1; i >= 0; i -= 1) {
        const p = puffs[i]
        p.age += 1
        if (p.age >= p.maxAge) {
          puffs.splice(i, 1)
          continue
        }

        const progress = p.age / p.maxAge
        const fade =
          progress < 0.2
            ? progress / 0.2
            : Math.pow(1 - (progress - 0.2) / 0.8, 1.6)

        const alpha = p.peakAlpha * fade
        p.x += p.vx
        p.y += p.vy
        p.radius += p.grow

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius)
        if (isDark) {
          grad.addColorStop(0, `rgba(246, 226, 179, ${alpha.toFixed(3)})`)
          grad.addColorStop(0.55, `rgba(212, 185, 130, ${(alpha * 0.4).toFixed(3)})`)
          grad.addColorStop(1, 'rgba(212, 185, 130, 0)')
        } else {
          grad.addColorStop(0, `rgba(107, 29, 38, ${(alpha * 0.65).toFixed(3)})`)
          grad.addColorStop(0.55, `rgba(166, 74, 88, ${(alpha * 0.28).toFixed(3)})`)
          grad.addColorStop(1, 'rgba(166, 74, 88, 0)')
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = grad
        ctx.fill()
      }

      // 2. 1 dot utama yang tetap ada & mengikuti kursor
      dot.x += (dot.targetX - dot.x) * 0.35
      dot.y += (dot.targetY - dot.y) * 0.35
      dot.alpha += ((dot.visible ? 0.92 : 0) - dot.alpha) * 0.2

      const desiredRadius =
        modeRef.current === 'card' ? 7 : modeRef.current === 'link' ? 6 : 4.5
      const finalRadius = desiredRadius * (dot.pressed ? 0.68 : 1)
      dot.radius += (finalRadius - dot.radius) * 0.25

      if (dot.alpha > 0.02) {
        ctx.beginPath()
        ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2)
        ctx.fillStyle = isDark
          ? `rgba(252, 238, 198, ${dot.alpha.toFixed(3)})`
          : `rgba(107, 29, 38, ${dot.alpha.toFixed(3)})`
        ctx.fill()
      }

      rafId = window.requestAnimationFrame(render)
    }

    rafId = window.requestAnimationFrame(render)

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    window.addEventListener('pointerout', onOut)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointerout', onOut)
    }
  }, [enabled, isDark])

  if (!enabled) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10000"
    />
  )
}
