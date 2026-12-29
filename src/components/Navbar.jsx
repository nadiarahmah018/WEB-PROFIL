import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { navLinks } from '../data/portfolioData.js'

function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'))
  const isFirstRender = useRef(true)

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      document.documentElement.classList.toggle('dark', isDark)
      return
    }
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light')
    } catch {
    }
  }, [isDark])

  const handleToggle = () => {
    const nextDark = !isDark
    const applyTheme = () => {
      document.documentElement.classList.toggle('dark', nextDark)
      setIsDark(nextDark)
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (typeof document.startViewTransition !== 'function' || prefersReduced) {
      applyTheme()
      return
    }

    document.startViewTransition(applyTheme)
  }

  const label = isDark ? 'Aktifkan Light Mode' : 'Aktifkan Dark Mode'

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className="btn btn-ghost h-10 w-10 shrink-0 p-0!"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        {isDark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
          </>
        ) : (
          <path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z" />
        )}
      </svg>
    </button>
  )
}

function useActiveSection() {
  const [active, setActive] = useState(navLinks[0].id)

  useEffect(() => {
    const firstEl = document.getElementById(navLinks[0].id)
    const scroller =
      firstEl?.closest('[data-scroll-container]') ||
      document.querySelector('[data-scroll-container]') ||
      null
    const update = () => {
      const scrollerRect = scroller ? scroller.getBoundingClientRect() : null
      const threshold = (scrollerRect ? scrollerRect.top : 0) + 140

      let current = navLinks[0].id
      for (const { id } of navLinks) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = id
        }
      }

      const atBottom = scroller
        ? scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4
        : window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4

      setActive(atBottom ? navLinks.at(-1).id : current)
    }
    update()
    const target = scroller || window
    target.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })

    return () => {
      target.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return active
}
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection()
  const headerRef = useRef(null)
  const mobileMenuRef = useRef(null)

  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', clearProps: 'transform' },
      )
    }, headerRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const menu = mobileMenuRef.current
    if (!menu) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      menu.style.display = open ? 'grid' : 'none'
      return
    }

    gsap.killTweensOf(menu)
    if (open) {
      menu.style.display = 'grid'
      gsap.fromTo(
        menu,
        { opacity: 0, y: -10, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.25, ease: 'power2.out' },
      )
    } else {
      gsap.to(menu, {
        opacity: 0,
        y: -8,
        scale: 0.98,
        duration: 0.18,
        ease: 'power2.in',
        onComplete: () => {
          if (mobileMenuRef.current) mobileMenuRef.current.style.display = 'none'
        },
      })
    }
  }, [open])

  const links = navLinks.map(({ id, label }) => (
    <li key={id}>
      <a
        href={`#${id}`}
        onClick={() => setOpen(false)}
        aria-current={active === id ? 'location' : undefined}
        className={`block whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
          active === id
            ? 'bg-accent text-on-accent shadow-sm'
            : 'text-muted hover:bg-surface-2 hover:text-ink'
        }`}
      >
        {label}
      </a>
    </li>
  ))

  return (
    <header
      ref={headerRef}
      className="pointer-events-none fixed top-4 left-0 right-0 z-50 flex flex-col items-center px-4"
    >
      <nav
        className="pointer-events-auto glass-pill flex w-full max-w-5xl items-center justify-between gap-4 rounded-full border border-line bg-surface-2/85 px-5 py-2.5 shadow-lg dark:bg-surface/85 lg:gap-8 lg:px-6 lg:py-2"
        aria-label="Navigasi utama"
      >
        <a
          href="#home"
          onClick={() => setOpen(false)}
          aria-label="Kembali ke Home"
          className="inline-flex h-10 shrink-0 items-center justify-center px-1 font-heading text-xl font-extrabold tracking-wider text-[#7a141a] transition hover:opacity-80 dark:text-[#eaa2a7]"
        >
          NR
        </a>

        <ul className="hidden flex-1 items-center justify-center gap-2 lg:flex xl:gap-3">
          {links}
        </ul>

        <div className="flex items-center gap-3 lg:ml-6 lg:gap-4">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="btn btn-ghost inline-flex h-10 w-10 shrink-0 p-0! lg:hidden"
          >
            <span className="flex flex-col gap-1.5" aria-hidden="true">
              <span className={`block h-0.5 w-4 bg-current transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`block h-0.5 w-4 bg-current transition-opacity ${open ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 w-4 bg-current transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </nav>



      <ul
        ref={mobileMenuRef}
        id="menu-mobile"
        style={{ display: 'none' }}
        className="pointer-events-auto glass-pill mt-2 w-full max-w-4xl grid-cols-2 gap-2 rounded-3xl border border-line bg-surface-2/95 p-3 shadow-xl dark:bg-surface/95 lg:hidden"
      >
        {links}
      </ul>
    </header>
  )
}
