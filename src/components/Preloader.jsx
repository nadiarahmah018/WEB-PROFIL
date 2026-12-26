import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const LOADING_TEXT = 'Menyiapkan layar utama untuk portofolio...'

export default function Preloader({ onDone }) {
  const wrapRef = useRef(null)
  const leftCurtainRef = useRef(null)
  const rightCurtainRef = useRef(null)
  const beamLeftRef = useRef(null)
  const beamRightRef = useRef(null)
  const blackoutRef = useRef(null)
  const hudRef = useRef(null)
  const onDoneRef = useRef(onDone)

  const [progress, setProgress] = useState(0)

  useEffect(() => {
    onDoneRef.current = onDone
  }, [onDone])

  useEffect(() => {
    const root = wrapRef.current
    if (!root) return

    let done = false
    const finish = () => {
      if (done) return
      done = true
      if (wrapRef.current) {
        wrapRef.current.style.pointerEvents = 'none'
        wrapRef.current.style.display = 'none'
      }
      onDoneRef.current?.()
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setProgress(100)
      finish()
      return
    }

    // Batas aman maksimal 4.8 detik agar tidak pernah mengunci halaman
    const safetyTimer = window.setTimeout(finish, 4800)

    const counter = { value: 0 }
    const tl = gsap.timeline({
      onComplete: finish,
    })

    // Ayun lampu sorot
    const swingLeft = gsap.to(beamLeftRef.current, {
      rotation: 8,
      duration: 1.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
    const swingRight = gsap.to(beamRightRef.current, {
      rotation: -8,
      duration: 1.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })

    tl.to(counter, {
      value: 100,
      duration: 2.2,
      ease: 'power2.inOut',
      onUpdate: () => {
        const current = Math.round(counter.value)
        const t = current / 100
        setProgress(current)
        gsap.set([beamLeftRef.current, beamRightRef.current], {
          opacity: Math.max(0, 0.9 * (1 - t * 1.05)),
        })
        gsap.set(blackoutRef.current, {
          opacity: Math.min(1, 0.25 + t * 0.75),
        })
      },
    })
      .to(hudRef.current, {
        opacity: 0,
        y: -10,
        duration: 0.3,
        ease: 'power2.in',
      })
      .add(() => {
        if (wrapRef.current) wrapRef.current.style.pointerEvents = 'none'
      })
      .to(
        leftCurtainRef.current,
        {
          xPercent: -100,
          duration: 0.9,
          ease: 'power3.inOut',
        },
        '+=0.05',
      )
      .to(
        rightCurtainRef.current,
        {
          xPercent: 100,
          duration: 0.9,
          ease: 'power3.inOut',
        },
        '<',
      )

    return () => {
      window.clearTimeout(safetyTimer)
      tl.kill()
      swingLeft.kill()
      swingRight.kill()
    }
  }, [])

  return (
    <div
      ref={wrapRef}
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-100 overflow-hidden select-none"
    >
      <div
        ref={leftCurtainRef}
        aria-hidden="true"
        className="cinema-curtain absolute top-0 left-0 h-full w-1/2 will-change-transform"
        style={{
          background:
            'linear-gradient(90deg, #2b070a 0%, #5b1016 58%, #3a090d 100%)',
          boxShadow: 'inset -18px 0 36px rgb(0 0 0 / 0.55)',
        }}
      />
      <div
        ref={rightCurtainRef}
        aria-hidden="true"
        className="cinema-curtain absolute top-0 right-0 h-full w-1/2 will-change-transform"
        style={{
          background:
            'linear-gradient(270deg, #2b070a 0%, #5b1016 58%, #3a090d 100%)',
          boxShadow: 'inset 18px 0 36px rgb(0 0 0 / 0.55)',
        }}
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          ref={beamLeftRef}
          className="absolute -top-24 left-[18%] h-[115vh] w-104 -translate-x-1/2 origin-top will-change-transform"
          style={{
            opacity: 0.9,
            clipPath: 'polygon(42% 0%, 58% 0%, 100% 100%, 0% 100%)',
            background:
              'linear-gradient(180deg, rgb(245 240 235 / 0.42) 0%, rgb(234 162 167 / 0.16) 45%, transparent 100%)',
          }}
        />
        <div
          ref={beamRightRef}
          className="absolute -top-24 left-[82%] h-[115vh] w-104 -translate-x-1/2 origin-top will-change-transform"
          style={{
            opacity: 0.9,
            clipPath: 'polygon(42% 0%, 58% 0%, 100% 100%, 0% 100%)',
            background:
              'linear-gradient(180deg, rgb(245 240 235 / 0.42) 0%, rgb(234 162 167 / 0.16) 45%, transparent 100%)',
          }}
        />
      </div>

      <div
        ref={blackoutRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#050304]"
        style={{ opacity: 0.25 }}
      />

      <div aria-hidden="true" className="cinema-grain pointer-events-none absolute inset-0" />

      <div
        ref={hudRef}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-[#f5f0eb]"
      >
        <p className="font-sans text-[11px] font-semibold tracking-[0.34em] uppercase text-[#eaa2a7]">
          Studio Preview
        </p>

        <h2 className="mt-4 max-w-2xl font-heading text-2xl font-semibold tracking-tight sm:text-4xl">
          {LOADING_TEXT}
        </h2>

        <div className="mt-8 w-64 max-w-full">
          <div className="flex items-baseline justify-between text-xs font-medium tracking-[0.2em] text-[#f5f0eb]/80">
            <span>LOADING</span>
            <span className="font-heading text-2xl font-bold tracking-normal text-[#f5f0eb] tabular-nums">
              {progress}%
            </span>
          </div>

          <div className="mt-2.5 h-0.5 w-full overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full bg-[#eaa2a7] transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
