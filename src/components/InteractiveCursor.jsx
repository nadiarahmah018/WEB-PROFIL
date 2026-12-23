import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, article.group'

export default function InteractiveCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [enabled, setEnabled] = useState(false)
  const [mode, setMode] = useState('default') // 'default' | 'link' | 'card'

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches
    if (prefersReduced || coarsePointer) {
      setEnabled(false)
      return
    }
    setEnabled(true)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 })

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' })
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' })
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.36, ease: 'power3.out' })
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.36, ease: 'power3.out' })

    let visible = false

    const show = () => {
      if (visible) return
      visible = true
      gsap.to([dot, ring], { opacity: 1, duration: 0.25, ease: 'power2.out' })
    }

    const hide = () => {
      visible = false
      gsap.to([dot, ring], { opacity: 0, duration: 0.2, ease: 'power2.out' })
    }

    const onMove = (e) => {
      show()
      dotX(e.clientX)
      dotY(e.clientY)
      ringX(e.clientX)
      ringY(e.clientY)

      const target = e.target instanceof Element ? e.target.closest(INTERACTIVE_SELECTOR) : null
      if (!target) {
        setMode('default')
        return
      }
      if (target.matches('a, button, [role="button"], input, textarea, select')) {
        setMode('link')
      } else {
        setMode('card')
      }
    }

    const onDown = () => {
      gsap.to(dot, { scale: 0.65, duration: 0.12, ease: 'power2.out' })
      gsap.to(ring, { scale: 0.82, duration: 0.15, ease: 'power2.out' })
    }

    const onUp = () => {
      gsap.to(dot, { scale: 1, duration: 0.2, ease: 'power2.out' })
      gsap.to(ring, { scale: 1, duration: 0.25, ease: 'power2.out' })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', hide)
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', hide)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
    }
  }, [enabled])

  if (!enabled) return null

  const ringSize =
    mode === 'link' ? 'h-12 w-12 border-accent bg-accent/10 dark:border-soft-rose dark:bg-soft-rose/10'
      : mode === 'card' ? 'h-14 w-14 border-deep-maroon/70 bg-deep-maroon/5 dark:border-soft-rose/70'
        : 'h-8 w-8 border-accent/55 dark:border-soft-rose/60'

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-70 rounded-full border transition-[width,height,background-color,border-color] duration-200 will-change-transform ${ringSize}`}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-71 h-2.5 w-2.5 rounded-full bg-accent transition-transform duration-150 dark:bg-soft-rose will-change-transform ${
          mode === 'link' ? 'scale-75' : 'scale-100'
        }`}
      />
    </>
  )
}
