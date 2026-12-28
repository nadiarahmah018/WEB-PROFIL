import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function ScrollChrome() {
  const barRef = useRef(null)
  const btnRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const setBarScale = barRef.current
      ? gsap.quickSetter(barRef.current, 'scaleX')
      : null

    const scroller = document.querySelector('[data-scroll-container]')
    if (!scroller) return

    let rafId = 0

    const update = () => {
      rafId = 0
      const scrollTop = scroller.scrollTop
      const docHeight = scroller.scrollHeight - scroller.clientHeight
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0

      if (setBarScale) {
        setBarScale(progress)
      } else if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`
      }

      setVisible(scrollTop > 180)
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update)
    }

    update()
    scroller.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      scroller.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    const btn = btnRef.current
    if (!btn) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    gsap.killTweensOf(btn)
    if (prefersReduced) {
      btn.style.opacity = visible ? '1' : '0'
      btn.style.pointerEvents = visible ? 'auto' : 'none'
      return
    }

    if (visible) {
      btn.style.pointerEvents = 'auto'
      gsap.to(btn, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.28,
        ease: 'power2.out',
      })
    } else {
      gsap.to(btn, {
        opacity: 0,
        y: 14,
        scale: 0.92,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => {
          if (btnRef.current) btnRef.current.style.pointerEvents = 'none'
        },
      })
    }
  }, [visible])

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.querySelector('[data-scroll-container]')?.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    })
  }

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-60 h-0.75 bg-line/40"
      >
        <div
          ref={barRef}
          className="h-full w-full origin-left bg-linear-to-r from-accent via-deep-maroon to-soft-rose will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <button
        ref={btnRef}
        type="button"
        onClick={scrollToTop}
        aria-label="Kembali ke atas"
        title="Kembali ke atas"
        style={{ opacity: 0, pointerEvents: 'none', transform: 'translateY(14px) scale(0.92)' }}
        className="glass-pill fixed right-5 bottom-5 z-50 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-line bg-surface-2/90 text-accent-text shadow-xl transition hover:-translate-y-1 hover:bg-accent hover:text-on-accent dark:bg-surface/90 dark:hover:bg-deep-maroon dark:hover:text-on-accent"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m18 15-6-6-6 6" />
        </svg>
      </button>
    </>
  )
}