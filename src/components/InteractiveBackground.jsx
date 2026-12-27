import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const SPOTLIGHTS = [
  { left: '14%', angle: -16, width: '24rem', height: '38rem', topAlpha: 0.11, driftAngle: 5, driftX: 22, duration: 10 },
  { left: '38%', angle: -6, width: '20rem', height: '40rem', topAlpha: 0.085, driftAngle: -4, driftX: -16, duration: 11.8 },
  { left: '62%', angle: 6, width: '20rem', height: '40rem', topAlpha: 0.085, driftAngle: 4, driftX: 16, duration: 12.8 },
  { left: '86%', angle: 16, width: '24rem', height: '38rem', topAlpha: 0.11, driftAngle: -5, driftX: -22, duration: 10.8 },
]

const MIST_PARTICLES = [
  { left: '8%', size: 120, blur: 32, alpha: 0.09, yDur: 18, xDrift: 18, delay: -4 },
  { left: '19%', size: 64, blur: 20, alpha: 0.12, yDur: 13, xDrift: -14, delay: -9 },
  { left: '31%', size: 185, blur: 48, alpha: 0.065, yDur: 24, xDrift: 24, delay: -15 },
  { left: '43%', size: 46, blur: 16, alpha: 0.14, yDur: 11, xDrift: 10, delay: -2 },
  { left: '54%', size: 145, blur: 38, alpha: 0.08, yDur: 21, xDrift: -22, delay: -11 },
  { left: '66%', size: 78, blur: 24, alpha: 0.11, yDur: 15, xDrift: 16, delay: -6 },
  { left: '77%', size: 210, blur: 54, alpha: 0.06, yDur: 26, xDrift: -26, delay: -19 },
  { left: '88%', size: 56, blur: 18, alpha: 0.13, yDur: 12, xDrift: -12, delay: -7 },
  { left: '94%', size: 110, blur: 30, alpha: 0.085, yDur: 19, xDrift: 14, delay: -13 },
]

const CONE_SOFT_MASK =
  'linear-gradient(180deg, #000 0%, rgba(0,0,0,0.55) 48%, transparent 94%), linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 18%, #000 50%, rgba(0,0,0,0.45) 82%, transparent 100%)'

export default function InteractiveBackground() {
  const rootRef = useRef(null)
  const rigRef = useRef(null)
  const spotRefs = useRef([])
  const mistRefs = useRef([])
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false,
  )

  useEffect(() => {
    const root = rootRef.current
    const rig = rigRef.current
    if (!root) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const scroller = root.closest('[data-scroll-container]') || root.parentElement
    const scrollTarget = scroller || window

    let rafId = 0
    const updateRigOpacity = () => {
      rafId = 0
      const dark = document.documentElement.classList.contains('dark')
      setIsDark((prev) => (prev === dark ? prev : dark))
      if (!rig) return
      const target = scroller && scroller.scrollHeight > scroller.clientHeight ? scroller : null
      const scrollTop = target ? target.scrollTop : window.scrollY
      const vh = target ? target.clientHeight : window.innerHeight || 800
      const fade = Math.max(0, Math.min(1, 1 - scrollTop / (vh * 0.85)))
      rig.style.opacity = (fade * (dark ? 0.92 : 0.6)).toFixed(3)
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateRigOpacity)
    }

    const themeObserver = new MutationObserver(updateRigOpacity)
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })

    updateRigOpacity()
    scrollTarget.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    const tweens = []

    if (!prefersReduced) {
      spotRefs.current.forEach((el, idx) => {
        if (!el) return
        const cfg = SPOTLIGHTS[idx]
        gsap.set(el, { rotate: cfg.angle, x: 0 })
        tweens.push(
          gsap.to(el, {
            rotate: cfg.angle + cfg.driftAngle,
            x: cfg.driftX,
            duration: cfg.duration,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }),
        )
      })

      mistRefs.current.forEach((el, idx) => {
        if (!el) return
        const cfg = MIST_PARTICLES[idx]
        const vh = window.innerHeight || 900

        tweens.push(
          gsap.fromTo(
            el,
            { y: -cfg.size * 1.4, x: 0, opacity: 0 },
            {
              y: vh + cfg.size * 1.4,
              x: cfg.xDrift,
              opacity: 1,
              duration: cfg.yDur,
              delay: cfg.delay,
              repeat: -1,
              ease: 'none',
              keyframes: [
                { opacity: 0, y: -cfg.size * 1.4, x: 0, duration: 0 },
                { opacity: 0.85, y: vh * 0.22, x: cfg.xDrift * 0.35, duration: cfg.yDur * 0.22 },
                { opacity: 1, y: vh * 0.58, x: -cfg.xDrift * 0.25, duration: cfg.yDur * 0.36 },
                { opacity: 0, y: vh + cfg.size * 1.4, x: cfg.xDrift, duration: cfg.yDur * 0.42 },
              ],
            },
          ),
        )
      })
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      themeObserver.disconnect()
      scrollTarget.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      tweens.forEach((t) => t.kill())
    }
  }, [])

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        className="absolute -top-36 -left-36 h-128 w-lg rounded-full blur-[96px]"
        style={{
          background:
            'radial-gradient(circle, rgb(122 20 26 / 0.14) 0%, transparent 72%)',
        }}
      />

      <div
        ref={rigRef}
        className="absolute inset-x-0 top-0 h-152"
        style={{ mixBlendMode: isDark ? 'screen' : 'normal' }}
      >
        {SPOTLIGHTS.map((spot, idx) => (
          <div
            key={spot.left}
            ref={(el) => {
              spotRefs.current[idx] = el
            }}
            className="absolute -top-10 -translate-x-1/2 blur-[36px] will-change-transform"
            style={{
              left: spot.left,
              width: spot.width,
              height: spot.height,
              transformOrigin: '50% 0%',
              background: `linear-gradient(180deg, rgb(234 162 167 / ${spot.topAlpha}) 0%, rgb(246 231 200 / ${(spot.topAlpha * 0.45).toFixed(3)}) 45%, transparent 100%)`,
              clipPath: 'polygon(44% 0%, 56% 0%, 94% 100%, 6% 100%)',
              maskImage: CONE_SOFT_MASK,
              maskComposite: 'intersect',
              WebkitMaskImage: CONE_SOFT_MASK,
              WebkitMaskComposite: 'source-in',
            }}
          />
        ))}
      </div>

      {MIST_PARTICLES.map((mist, idx) => {
        const lightAlpha = Math.min(0.32, +(mist.alpha * 2.1).toFixed(3))
        const darkAlpha = Math.min(0.34, +(mist.alpha * 2.3).toFixed(3))

        return (
          <div
            key={`${mist.left}-${mist.size}`}
            ref={(el) => {
              mistRefs.current[idx] = el
            }}
            className="absolute top-0 -translate-x-1/2 rounded-full will-change-transform"
            style={{
              left: mist.left,
              width: `${mist.size}px`,
              height: `${Math.round(mist.size * 0.72)}px`,
              filter: `blur(${mist.blur}px)`,
              mixBlendMode: isDark ? 'screen' : 'multiply',
              background: isDark
                ? `radial-gradient(circle, rgb(250 204 21 / ${darkAlpha}) 0%, rgb(234 179 8 / ${(darkAlpha * 0.48).toFixed(3)}) 52%, transparent 78%)`
                : `radial-gradient(circle, rgb(217 150 20 / ${lightAlpha}) 0%, rgb(245 190 55 / ${(lightAlpha * 0.42).toFixed(3)}) 52%, transparent 78%)`,
            }}
          />
        )
      })}
    </div>
  )
}
