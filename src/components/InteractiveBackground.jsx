import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function InteractiveBackground() {
  const glowRef = useRef(null)

  useEffect(() => {
    const el = glowRef.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    if (prefersReduced || coarse) return

    // Posisikan awal di tengah-kanan layar supaya langsung terlihat sebelum mouse gerak
    gsap.set(el, { x: window.innerWidth * 0.72, y: window.innerHeight * 0.35 })

    const xTo = gsap.quickTo(el, 'x', { duration: 0.75, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.75, ease: 'power3.out' })

    const onMove = (e) => {
      xTo(e.clientX)
      yTo(e.clientY)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Pola titik tipis */}
      <div className="dot-pattern absolute inset-0 opacity-60 dark:opacity-45" />

      {/* Cahaya ambient statis di sudut biar tidak flat */}
      <div
        className="absolute -top-32 -left-32 h-128 w-lg rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgb(122 20 26 / 0.14) 0%, transparent 70%)',
        }}
      />

      {/* Spotlight interaktif mengikuti kursor */}
      <div
        ref={glowRef}
        className="absolute top-0 left-0 h-152 w-152 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgb(234 162 167 / 0.28) 0%, rgb(122 20 26 / 0.18) 38%, transparent 70%)',
        }}
      />
    </div>
  )
}
