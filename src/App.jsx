import InteractiveBackground from './components/InteractiveBackground.jsx'
import Preloader from './components/Preloader.jsx'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import {
  siHtml5,
  siCss,
  siJavascript,
  siTailwindcss,
  siReact,
  siFigma,
  siFlutter,
  siDart,
  siPhp,
  siMysql,
  siPython,
  siGooglecolab,
  siGithub,
  siLinux,
} from 'simple-icons'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import SectionHeading from './components/SectionHeading.jsx'
import ProjectCard from './components/ProjectCard.jsx'
import InteractiveCursor from './components/InteractiveCursor.jsx'
import ScrollChrome from './components/ScrollChrome.jsx'
import { usePortfolioMotion } from './hooks/usePortfolioMotion.js'
import {
  certificates,
  education,
  experience,
  profile,
  projectFilters,
  projects,
  skillGroups,
  about,
} from './data/portfolioData.js'

gsap.registerPlugin(ScrollTrigger)

const SKILL_BRANDS = {
  HTML: {
    icon: siHtml5,
    color: `#${siHtml5.hex}`,
    bgHover: `#${siHtml5.hex}`,
    textHover: '#FFFFFF',
  },
  CSS: {
    icon: siCss,
    color: `#${siCss.hex}`,
    bgHover: `#${siCss.hex}`,
    textHover: '#FFFFFF',
  },
  JavaScript: {
    icon: siJavascript,
    color: `#${siJavascript.hex}`,
    bgHover: `#${siJavascript.hex}`,
    textHover: '#1A1408',
  },
  'Tailwind CSS': {
    icon: siTailwindcss,
    color: `#${siTailwindcss.hex}`,
    bgHover: `#${siTailwindcss.hex}`,
    textHover: '#06202A',
  },
  React: {
    icon: siReact,
    color: `#${siReact.hex}`,
    bgHover: '#20232A',
    textHover: `#${siReact.hex}`,
  },
  Figma: {
    icon: siFigma,
    color: `#${siFigma.hex}`,
    bgHover: '#2C2C2C',
    textHover: '#FFFFFF',
  },
  Flutter: {
    icon: siFlutter,
    color: `#${siFlutter.hex}`,
    bgHover: `#${siFlutter.hex}`,
    textHover: '#FFFFFF',
  },
  Dart: {
    icon: siDart,
    color: `#${siDart.hex}`,
    bgHover: `#${siDart.hex}`,
    textHover: '#FFFFFF',
  },
  PHP: {
    icon: siPhp,
    color: `#${siPhp.hex}`,
    bgHover: `#${siPhp.hex}`,
    textHover: '#FFFFFF',
  },
  MySQL: {
    icon: siMysql,
    color: `#${siMysql.hex}`,
    bgHover: `#${siMysql.hex}`,
    textHover: '#FFFFFF',
  },
  Python: {
    icon: siPython,
    color: `#${siPython.hex}`,
    bgHover: `#${siPython.hex}`,
    textHover: '#FFFFFF',
  },
  'Google Colab': {
    icon: siGooglecolab,
    color: `#${siGooglecolab.hex}`,
    bgHover: `#${siGooglecolab.hex}`,
    textHover: '#1F1600',
  },
  'Git/GitHub': {
    icon: siGithub,
    color: `#${siGithub.hex}`,
    bgHover: `#${siGithub.hex}`,
    textHover: '#FFFFFF',
  },
  Linux: {
    icon: siLinux,
    color: `#${siLinux.hex}`,
    bgHover: '#1D1D1D',
    textHover: `#${siLinux.hex}`,
  },
}

const SECTION_STAGE =
  'flex min-h-dvh w-full snap-start snap-always flex-col justify-center py-24'

function Hero() {
  const heroPoster = {
    title: profile.name,
    category: 'HOME',
    year: 'S1 IF',
    summary: 'OPENING · Mahasiswa Informatika Universitas Mulawarman',
    stack: ['Web', 'Mobile', 'ML'],
    image: profile.photo,
    imagePosition: 'object-right',
    link: '#tentang',
  }

  return (
    <section
      id="home"
      className={`relative overflow-hidden ${SECTION_STAGE} pt-28`}
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        <div data-hero className="flex justify-center lg:col-span-4 lg:justify-start">
          <div className="w-full max-w-60 sm:max-w-70">
            <ProjectCard project={heroPoster} />
          </div>
        </div>

        <div className="text-left lg:col-span-8">
          <p data-hero className="text-3xl text-muted">Hai,</p>
          <h1 data-hero className="mt-2 text-5xl font-extrabold tracking-tight md:text-6xl lg:text-7xl">
            Selamat Datang di Portofolio saya
          </h1>

          <p
            data-hero
            className="role-glow mt-4 text-xl font-semibold text-accent-text"
          >
            Nadia Rahmah · Mahasiswa S1 Informatika
          </p>

          <p data-hero className="mt-6 text-justify text-lg leading-relaxed text-muted">
            Saya senang mencari pengalaman belajar yang baru, menikmati setiap proses dalam perjalanan akademik, dan selalu penasaran untuk mencoba teknologi yang terus berkembang
          </p>
          <div data-hero className="mt-8 flex flex-wrap gap-3">
            <a href="#proyek" className="btn btn-primary">Lihat Proyek</a>
            <a href="#kontak" className="btn btn-ghost">Hubungi Saya</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  const aboutPoster = {
    title: profile.name,
    category: 'PROFIL',
    year: 'S1 IF',
    summary: 'Mahasiswa Informatika Universitas Mulawarman',
    stack: ['UI/UX', 'Web', 'Mobile'],
    image: '/FotoTentang.jpeg',
    link: '#kontak',
  }

  const instagramUrl = profile.instagram
    ? profile.instagram.startsWith('http')
      ? profile.instagram
      : `https://instagram.com/${profile.instagram.replace(/^@/, '')}`
    : ''

  const linkedinUrl = profile.linkedin
    ? profile.linkedin.startsWith('http')
      ? profile.linkedin
      : `https://${profile.linkedin}`
    : ''

  const githubRaw = profile.github || 'https://github.com/nadiarahmah018'
  const githubUrl = githubRaw.startsWith('http')
    ? githubRaw
    : `https://${githubRaw}`

  const socialLinks = [
    instagramUrl && {
      key: 'instagram',
      label: 'Instagram',
      href: instagramUrl,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
          <circle cx="12" cy="12" r="3.6" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    linkedinUrl && {
      key: 'linkedin',
      label: 'LinkedIn',
      href: linkedinUrl,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94ZM20.44 13.02c0-2.82-1.5-4.13-3.51-4.13-1.62 0-2.34.89-2.75 1.51V8.5h-3.38c.04.96 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.27-.66.87-1.35 1.89-1.35 1.33 0 1.87 1.02 1.87 2.51V19.5h3.38v-6.48Z" />
        </svg>
      ),
    },
    githubUrl && {
      key: 'github',
      label: 'GitHub',
      href: githubUrl,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
        </svg>
      ),
    },
  ].filter(Boolean)

  return (
    <section id="tentang" data-section className={SECTION_STAGE}>
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        <div data-anim className="text-justify lg:col-span-8 [&>div]:mb-4">
          <SectionHeading eyebrow="PROLOG" title="TENTANG SAYA" />
          <p className="text-lg leading-relaxed text-muted">{about.text}</p>

          <ul className="mt-6 flex flex-wrap justify-start gap-2">
            {about.facts.map((fact) => (
              <li key={fact} className="pill">{fact}</li>
            ))}
          </ul>

          {socialLinks.length > 0 && (
            <div className="mt-3 flex items-center gap-2.5">
              {socialLinks.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-accent/25 bg-[#f3e6e4]/90 text-[#4a0e14] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent-text dark:border-[#eaa2a7]/25 dark:bg-[#2a0f14] dark:text-[#f6e7c8] dark:hover:border-[#eaa2a7]/55 dark:hover:text-[#eaa2a7]"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          )}
        </div>

        <div data-anim className="order-first flex justify-center lg:order-last lg:col-span-4 lg:justify-end">
          <div className="w-full max-w-60 sm:max-w-70">
            <ProjectCard project={aboutPoster} />
          </div>
        </div>
      </div>
    </section>
  )
}

function SkillLogo({ name }) {
  const icon = SKILL_BRANDS[name]?.icon
  if (!icon) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="7" />
      </svg>
    )
  }

  return (
    <svg
      role="img"
      aria-label={icon.title}
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5 fill-current"
    >
      <path d={icon.path} />
    </svg>
  )
}

const TICKET_MASK = {
  maskImage:
    'radial-gradient(circle at 0 calc(100% - 72px), transparent 10px, #000 10.5px), radial-gradient(circle at 100% calc(100% - 72px), transparent 10px, #000 10.5px)',
  maskSize: '51% 100%, 51% 100%',
  maskPosition: 'left, right',
  maskRepeat: 'no-repeat',
}

const BARCODE =
  'repeating-linear-gradient(90deg, currentColor 0 2px, transparent 2px 4px, currentColor 4px 5px, transparent 5px 9px, currentColor 9px 12px, transparent 12px 14px)'

function Skills() {
  return (
    <section id="kemampuan" data-section className={SECTION_STAGE}>
      <div data-anim>
        <SectionHeading eyebrow="SCENE 01 · 00:00" title="KEMAMPUAN" />
      </div>

      <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.title} data-anim>
            <article className="h-full drop-shadow-[0_0_1px_rgb(122_20_26/0.6)] transition-transform duration-300 hover:-translate-y-1.5 dark:drop-shadow-none">
              <div
                className="flex h-full flex-col rounded-2xl bg-[#f3e6e4] text-[#4a0e14] dark:bg-[#2a0f14] dark:text-[#f6e7c8]"
                style={TICKET_MASK}
              >
                <div className="flex-1 p-3 pb-0">
                  <div className="h-full rounded-xl border-2 border-[#7a141a]/25 p-4 dark:border-[#eaa2a7]/25">
                    <h3 className="border-b border-[#7a141a]/20 pb-3 text-center text-xl font-bold tracking-tight dark:border-[#eaa2a7]/20">
                      {group.title}
                    </h3>
                    <ul className="mt-4 flex flex-wrap justify-center gap-2">
                      {group.items.map((item) => {
                        const brand = SKILL_BRANDS[item] ?? {
                          color: '#7a141a',
                          bgHover: '#7a141a',
                          textHover: '#f6e7c8',
                        }

                        return (
                          <li
                            key={item}
                            style={{
                              '--brand-color': brand.color,
                              '--brand-hover-bg': brand.bgHover,
                              '--brand-hover-text': brand.textHover,
                            }}
                            className="skill-chip inline-flex items-center gap-2 rounded-full border border-[#7a141a]/20 bg-[#fcf7f6] py-1 pr-3 pl-1.5 text-xs font-semibold text-[#4a0e14] transition-all duration-200 dark:border-[#eaa2a7]/25 dark:bg-[#3a161c] dark:text-[#f6e7c8]"
                          >
                            <span
                              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/95 shadow-xs"
                              style={{ color: brand.color }}
                            >
                              <SkillLogo name={item} />
                            </span>
                            <span>{item}</span>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </div>

                <div aria-hidden="true" className="relative flex h-18 items-center justify-between gap-4 px-6">
                  <span className="absolute inset-x-5 top-0 border-t-2 border-dashed border-[#7a141a]/35 dark:border-[#eaa2a7]/30" />
                  <span className="font-heading text-sm font-bold">Admit one</span>
                  <span className="h-8 w-28 opacity-80" style={{ background: BARCODE }} />
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}

function Projects({ filter, onFilterChange, onSelectProject }) {
  const visible = filter === 'Semua' ? projects : projects.filter((p) => p.category === filter)
  const trackRef = useRef(null)
  const viewportRef = useRef(null)
  const [offset, setOffset] = useState(0)
  const [visibleCount, setVisibleCount] = useState(3)
  const [isPaused, setIsPaused] = useState(false)
  const isResettingRef = useRef(false)

  useEffect(() => {
    const syncCount = () => {
      if (window.innerWidth < 640) setVisibleCount(1)
      else if (window.innerWidth < 1024) setVisibleCount(2)
      else setVisibleCount(3)
    }
    syncCount()
    window.addEventListener('resize', syncCount)
    return () => window.removeEventListener('resize', syncCount)
  }, [])

  const canLoop = visible.length > visibleCount
  const loopItems = canLoop ? [...visible, ...visible] : visible

  const getStep = useCallback(() => {
    const firstCard = trackRef.current?.firstElementChild
    if (!firstCard) return 0
    const gap = 20
    return firstCard.getBoundingClientRect().width + gap
  }, [])

  const scrollToOffset = useCallback(
    (nextIndex, behavior = 'smooth') => {
      const viewport = viewportRef.current
      const step = getStep()
      if (!viewport || !step) return

      if (!canLoop) {
        const clamped = Math.max(0, Math.min(nextIndex, Math.max(0, visible.length - visibleCount)))
        setOffset(clamped)
        viewport.scrollTo({ left: clamped * step, behavior })
        return
      }

      const cycleWidth = visible.length * step
      let target = nextIndex

      if (target >= visible.length) {
        isResettingRef.current = true
        viewport.scrollTo({ left: viewport.scrollLeft - cycleWidth, behavior: 'auto' })
        target = nextIndex - visible.length
        requestAnimationFrame(() => {
          isResettingRef.current = false
          viewport.scrollTo({ left: target * step, behavior })
        })
      } else if (target < 0) {
        isResettingRef.current = true
        viewport.scrollTo({ left: viewport.scrollLeft + cycleWidth, behavior: 'auto' })
        target = nextIndex + visible.length
        requestAnimationFrame(() => {
          isResettingRef.current = false
          viewport.scrollTo({ left: target * step, behavior })
        })
      } else {
        viewport.scrollTo({ left: target * step, behavior })
      }

      const normalized = ((target % visible.length) + visible.length) % visible.length
      setOffset(normalized)
    },
    [canLoop, getStep, visible.length, visibleCount],
  )

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    isResettingRef.current = true
    viewport.scrollTo({ left: 0, behavior: 'auto' })
    setOffset(0)
    const id = requestAnimationFrame(() => {
      isResettingRef.current = false
    })
    return () => cancelAnimationFrame(id)
  }, [filter, visibleCount])

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport || !canLoop) return

    let rafId = 0
    const onScroll = () => {
      if (isResettingRef.current || rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        const step = getStep()
        if (!step) return
        const cycleWidth = visible.length * step

        if (viewport.scrollLeft >= cycleWidth) {
          isResettingRef.current = true
          viewport.scrollTo({ left: viewport.scrollLeft - cycleWidth, behavior: 'auto' })
          requestAnimationFrame(() => {
            isResettingRef.current = false
          })
        }

        const idx = Math.round(viewport.scrollLeft / step) % visible.length
        setOffset((idx + visible.length) % visible.length)
      })
    }

    viewport.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      viewport.removeEventListener('scroll', onScroll)
    }
  }, [canLoop, getStep, visible.length])

  useEffect(() => {
    if (!canLoop || isPaused) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const timer = window.setInterval(() => {
      scrollToOffset(offset + 1, 'smooth')
    }, 1300)

    return () => window.clearInterval(timer)
  }, [canLoop, isPaused, offset, scrollToOffset])

  return (
    <section
      id="proyek"
      data-section
      className={SECTION_STAGE}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div data-anim className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow="SCENE 02 · 00:15" title="PROYEK" />

        {canLoop && (
          <div className="mb-6 flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToOffset(offset - 1)}
              aria-label="Poster proyek sebelumnya"
              className="btn btn-ghost h-10 w-10 p-0!"
            >
              ←
            </button>
            <span
              aria-label="Loop tak berhingga"
              className="px-2 text-base font-semibold tracking-widest text-muted"
            >
              ∞
            </span>
            <button
              type="button"
              onClick={() => scrollToOffset(offset + 1)}
              aria-label="Poster proyek berikutnya"
              className="btn btn-ghost h-10 w-10 p-0!"
            >
              →
            </button>
          </div>
        )}
      </div>

      <div data-anim className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter kategori proyek">
        {projectFilters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onFilterChange(item)}
            aria-pressed={filter === item}
            className={`btn ${filter === item ? 'btn-primary' : 'btn-ghost'}`}
          >
            {item}
          </button>
        ))}
      </div>

      <div
        ref={viewportRef}
        style={{ WebkitOverflowScrolling: 'touch', touchAction: 'pan-x pan-y' }}
        className="snap-x snap-proximity overflow-x-auto pb-2 [scrollbar-none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        <div ref={trackRef} className="flex gap-5">
          {loopItems.map((project, idx) => (
            <div
              key={`${project.title}-${idx}`}
              className="w-full shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
            >
              <div className="flex h-full flex-col gap-3">
                <ProjectCard project={project} />

                <button
                  type="button"
                  onClick={() => {
                    setIsPaused(true)
                    onSelectProject?.(project)
                  }}
                  className="glass-pill inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-accent/25 bg-[#f3e6e4]/90 px-4 py-2 text-xs font-semibold tracking-wide text-[#4a0e14] transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/55 hover:bg-accent hover:text-on-accent dark:border-[#eaa2a7]/25 dark:bg-[#2a0f14]/85 dark:text-[#f6e7c8] dark:hover:border-[#eaa2a7]/55 dark:hover:bg-[#3a161c] dark:hover:text-[#eaa2a7]"
                >
                  <span>Lihat detail</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [project, onClose])

  if (!project) return null

  const infoRows = [
    { label: 'Nama proyek', value: project.title },
    { label: 'Bulan & tahun pengerjaan', value: project.period || project.year || '-' },
    { label: 'Jenis proyek', value: project.projectType || 'Personal' },
    { label: 'Peran saya dalam proyek', value: project.role || '-' },
    { label: 'Status proyek', value: project.status || 'Completed' },
  ]

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Detail proyek ${project.title}`}
      onClick={onClose}
      className="fixed inset-0 z-999 flex items-center justify-center overscroll-none bg-[#120507]/85 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#eaa2a7]/25 bg-[#1b090d] text-[#f5f0eb] shadow-[0_28px_70px_rgba(0,0,0,0.75)]"
      >
        <div className="relative h-56 w-full shrink-0 overflow-hidden bg-[#120507] sm:h-64">
        <img
          src={project.detailImage || project.image}
          alt={project.title}
          className="h-full w-full object-cover"
        />

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="btn btn-ghost absolute top-3 right-3 h-9 w-9 border-[#eaa2a7]/30 bg-[#1b090d]/85 p-0! text-[#f5f0eb] hover:bg-[#3a161c]"
          >
            ✕
          </button>
        </div>

        <div data-modal-scroll className="space-y-5 overflow-y-auto overscroll-contain p-5 sm:p-6">
          <section>
            <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-[#eaa2a7]">
              Informasi Proyek
            </h3>
            <dl className="mt-2.5 grid grid-cols-1 gap-2 rounded-xl border border-[#eaa2a7]/15 bg-[#240b10] p-4 text-sm sm:grid-cols-2">
              {infoRows.map((row) => (
                <div key={row.label} className="space-y-0.5">
                  <dt className="text-[11px] text-[#f5f0eb]/65">{row.label}</dt>
                  <dd className="font-semibold text-[#f5f0eb]">{row.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-[#eaa2a7]">
              Deskripsi Proyek
            </h4>
            <p className="mt-1.5 text-justify text-sm leading-relaxed text-[#f5f0eb]/85">
              {project.summary}
            </p>
          </section>

          {project.features?.length > 0 && (
            <section>
              <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-[#eaa2a7]">
                Fitur Utama
              </h4>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#f5f0eb]/85">
                {project.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
            </section>
          )}

          {project.stack?.length > 0 && (
            <section>
              <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-[#eaa2a7]">
                Teknologi
              </h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#eaa2a7]/25 bg-[#3a161c] px-3 py-1 text-xs font-semibold text-[#f6e7c8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          )}

          {project.contributions?.length > 0 && (
            <section>
              <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-[#eaa2a7]">
                Kontribusi
              </h4>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#f5f0eb]/85">
                {project.contributions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {project.link && (
            <div className="pt-2">
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary w-full justify-center"
              >
                Lihat Proyek
              </a>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}

function Education() {
  const items = [
    {
      key: 'education',
      side: 'right',
      reel: 'TAKE 01',
      period: education.period,
      title: `${education.school} · ${education.city}`,
      subtitle: education.degree,
      kind: 'edu',
    },
    {
      key: 'experience',
      side: 'left',
      reel: 'TAKE 02',
      period: experience.period,
      title: experience.role,
      subtitle: experience.place,
      kind: 'exp',
    },
  ]

  return (
    <section id="pendidikan" data-section className={SECTION_STAGE}>
      <div data-anim>
        <SectionHeading eyebrow="SCENE 03 · 00:35" title="PENDIDIKAN" />
      </div>

      <div className="relative mx-auto w-full max-w-5xl py-4">
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-4 w-px bg-linear-to-b from-transparent via-accent/55 to-transparent dark:via-soft-rose/45 md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-8 md:space-y-10">
          {items.map((item) => {
            const isRight = item.side === 'right'

            return (
              <div
                key={item.key}
                data-anim
                className="relative grid items-center gap-4 pl-12 md:grid-cols-2 md:gap-12 md:pl-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-4 top-1/2 z-10 flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-soft-rose/30 shadow-[0_0_16px_rgba(122,20,26,0.55)] dark:shadow-[0_0_16px_rgba(234,162,167,0.5)] md:left-1/2"
                >
                  <span className="h-2 w-2 rounded-full bg-accent dark:bg-soft-rose" />
                </span>

                {isRight && <div className="hidden md:block" />}

                <article
                  className={`relative overflow-hidden rounded-2xl border border-accent/25 bg-[#f3e6e4]/95 p-6 text-[#4a0e14] shadow-[0_18px_36px_-22px_rgba(74,14,20,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 dark:border-[#eaa2a7]/25 dark:bg-[#240b10]/95 dark:text-[#f6e7c8] dark:shadow-[0_22px_44px_-24px_rgba(0,0,0,0.85)] dark:hover:border-[#eaa2a7]/45 ${
                    isRight ? 'md:col-start-2 md:-mt-3' : 'md:col-start-1 md:mt-5'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-accent via-deep-maroon to-soft-rose opacity-85"
                  />

                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-[#fcf7f6] text-accent-text shadow-xs dark:border-[#eaa2a7]/20 dark:bg-[#3a161c] dark:text-soft-rose">
                        {item.kind === 'edu' ? (
                          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M22 9 12 5 2 9l10 4 10-4Z" />
                            <path d="M6 10.6V16a6 6 0 0 0 12 0v-5.4" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <rect x="3" y="7" width="18" height="12" rx="2" />
                            <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                          </svg>
                        )}
                      </span>
                      <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-accent-text/85 dark:text-soft-rose/85">
                        {item.reel}
                      </span>
                    </div>

                    <span className="rounded-full border border-accent/20 bg-[#fcf7f6] px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#4a0e14] dark:border-[#eaa2a7]/25 dark:bg-[#3a161c] dark:text-[#f6e7c8]">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold tracking-tight sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5c4949] dark:text-[#f6e7c8]/80">
                    {item.subtitle}
                  </p>
                </article>

                {!isRight && <div className="hidden md:block" />}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Certificates({ onModalChange }) {
  const items = certificates.filter((item) => item.title?.trim())
  const [selectedCert, setSelectedCert] = useState(null)

  useEffect(() => {
    onModalChange?.(Boolean(selectedCert))
  }, [selectedCert, onModalChange])

  useEffect(() => {
    if (!selectedCert) return

    const scroller =
      document.querySelector('[data-scroll-container]') || document.scrollingElement
    const savedTop = scroller ? scroller.scrollTop : window.scrollY

    const prev = {
      overflow: scroller?.style.overflow ?? '',
      scrollSnapType: scroller?.style.scrollSnapType ?? '',
      scrollBehavior: scroller?.style.scrollBehavior ?? '',
      bodyOverflow: document.body.style.overflow ?? '',
    }

    if (scroller) {
      scroller.style.overflow = 'hidden'
      scroller.style.scrollSnapType = 'none'
      scroller.style.scrollBehavior = 'auto'
      scroller.scrollTop = savedTop
    }
    document.body.style.overflow = 'hidden'

    const blockOutsideScroll = (e) => {
      if (e.target instanceof Element && e.target.closest('[data-modal-scroll]')) {
        return
      }
      e.preventDefault()
      if (scroller) scroller.scrollTop = savedTop
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null)
    }

    window.addEventListener('wheel', blockOutsideScroll, { passive: false, capture: true })
    window.addEventListener('touchmove', blockOutsideScroll, { passive: false, capture: true })
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('wheel', blockOutsideScroll, { capture: true })
      window.removeEventListener('touchmove', blockOutsideScroll, { capture: true })
      window.removeEventListener('keydown', onKeyDown)

      if (scroller) {
        scroller.style.overflow = prev.overflow
        scroller.style.scrollSnapType = prev.scrollSnapType
        scroller.style.scrollBehavior = prev.scrollBehavior
        scroller.scrollTop = savedTop
      }
      document.body.style.overflow = prev.bodyOverflow
    }
  }, [selectedCert])

  if (!items.length) return null

  const fileUrl = selectedCert?.file || selectedCert?.pdf || selectedCert?.image || ''
  const isPdf = fileUrl.toLowerCase().endsWith('.pdf')

  return (
    <section id="sertifikat" data-section className={SECTION_STAGE}>
      <div data-anim>
        <SectionHeading eyebrow="SCENE 04 · 00:55" title="SERTIFIKAT" />
      </div>

      <div className="divide-y divide-line border-y border-line">
        {items.map((cert) => (
          <button
            key={cert.id || cert.title}
            type="button"
            onClick={() => setSelectedCert(cert)}
            className="group flex w-full cursor-pointer flex-col gap-1.5 py-4 text-left transition-colors hover:bg-surface-2/45 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-3"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="truncate text-sm font-medium text-ink transition-colors group-hover:text-accent-text dark:group-hover:text-soft-rose sm:text-base">
                  {cert.title}
                </h3>
                {cert.category && (
                  <span className="rounded-full border border-line bg-surface-2 px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase text-muted">
                    {cert.category}
                  </span>
                )}
              </div>
              <p className="text-xs text-muted">{cert.issuer}</p>
            </div>

            <div className="flex shrink-0 items-center gap-3 text-xs text-muted sm:text-sm">
              <span>{cert.year}</span>
              <span className="rounded-full border border-line bg-surface-2 px-2.5 py-0.5 text-[11px] font-semibold text-ink transition-colors group-hover:border-accent-text/50 group-hover:text-accent-text dark:group-hover:text-soft-rose">
                Lihat
              </span>
            </div>
          </button>
        ))}
      </div>

      {selectedCert &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-999 flex items-center justify-center overscroll-none bg-[#120507]/85 p-4 backdrop-blur-xs"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#eaa2a7]/25 bg-[#1b090d] text-[#f5f0eb] shadow-[0_28px_70px_rgba(0,0,0,0.75)]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#eaa2a7]/15 px-5 py-4">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#eaa2a7]">
                    {selectedCert.category ? `${selectedCert.category} · ` : ''}
                    {selectedCert.issuer} · {selectedCert.year}
                  </p>
                  <h3 className="mt-1 truncate text-lg font-bold">
                    {selectedCert.title}
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {fileUrl && (
                    <a
                      href={encodeURI(fileUrl)}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-ghost h-9 border-[#eaa2a7]/25 px-3 text-xs text-[#f5f0eb] hover:bg-[#3a161c]"
                    >
                      Buka Tab Baru
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Tutup pratinjau sertifikat"
                    className="btn btn-ghost h-9 w-9 border-[#eaa2a7]/25 p-0! text-[#f5f0eb] hover:bg-[#3a161c]"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div data-modal-scroll className="overflow-y-auto overscroll-contain p-4 sm:p-6">
                {selectedCert.summary && (
                  <p className="mb-4 text-justify text-sm leading-relaxed text-[#f5f0eb]/80">
                    {selectedCert.summary}
                  </p>
                )}

                <div className="flex min-h-80 items-center justify-center rounded-xl bg-[#120507] p-3">
                  {fileUrl ? (
                    isPdf ? (
                      <iframe
                        src={`${encodeURI(fileUrl)}#view=FitH`}
                        title={`Sertifikat ${selectedCert.title}`}
                        className="h-[58dvh] w-full rounded-lg border-0 bg-white"
                      />
                    ) : (
                      <img
                        src={encodeURI(fileUrl)}
                        alt={`Sertifikat ${selectedCert.title}`}
                        className="max-h-[58dvh] w-auto rounded-lg object-contain shadow-lg"
                      />
                    )
                  ) : (
                    <div className="rounded-xl border border-dashed border-[#eaa2a7]/30 px-6 py-10 text-center text-sm text-[#f5f0eb]/75">
                      File sertifikat belum ditambahkan di <code className="text-[#eaa2a7]">portfolioData.js</code>.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  )
}

function Contact() {
  const linkedinUrl = profile.linkedin
    ? profile.linkedin.startsWith('http')
      ? profile.linkedin
      : `https://${profile.linkedin}`
    : ''

  const instagramUrl = profile.instagram
    ? profile.instagram.startsWith('http')
      ? profile.instagram
      : `https://instagram.com/${profile.instagram.replace(/^@/, '')}`
    : ''

  const emailAddress = profile.email?.trim() || ''
  const emailUrl = emailAddress
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailAddress)}&su=${encodeURIComponent('Pesan dari portofolio')}`
    : ''

  const contactItems = [
    emailUrl && {
      key: 'email',
      label: 'EMAIL',
      value: emailAddress,
      href: emailUrl,
      external: true,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      ),
    },
    instagramUrl && {
      key: 'instagram',
      label: 'INSTAGRAM',
      value: `@${profile.instagram.replace(/^@/, '')}`,
      href: instagramUrl,
      external: true,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
          <circle cx="12" cy="12" r="3.6" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    linkedinUrl && {
      key: 'linkedin',
      label: 'LINKEDIN',
      value: linkedinUrl.replace(/^https?:\/\//, ''),
      href: linkedinUrl,
      external: true,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94ZM20.44 13.02c0-2.82-1.5-4.13-3.51-4.13-1.62 0-2.34.89-2.75 1.51V8.5h-3.38c.04.96 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.27-.66.87-1.35 1.89-1.35 1.33 0 1.87 1.02 1.87 2.51V19.5h3.38v-6.48Z" />
        </svg>
      ),
    },
    profile.github && {
      key: 'github',
      label: 'GITHUB',
      value: profile.github.replace(/^https?:\/\//, ''),
      href: profile.github,
      external: true,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
        </svg>
      ),
    },
  ].filter(Boolean)

  return (
    <section id="kontak" data-section className={SECTION_STAGE}>
      <div data-anim>
        <SectionHeading eyebrow="END CREDITS · 01:30" title="KONTAK" />
      </div>

      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div data-anim className="space-y-3 text-justify lg:col-span-5">
          <h3 className="text-3xl font-extrabold tracking-tight">Mari Berkolaborasi</h3>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Terbuka untuk diskusi proyek web, mobile, UI/UX, atau eksperimen ML.
          </p>
        </div>

        <div className="flex flex-col gap-3 lg:col-span-7">
          {contactItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
              aria-label={item.label}
              className="card group flex items-center justify-between gap-3.5 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-text/60 hover:bg-surface-2/85 hover:shadow-[0_14px_30px_-18px_rgb(122_20_26/0.55)] dark:hover:bg-surface"
            >
              <span className="flex min-w-0 items-center gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/12 text-accent-text transition-colors duration-200 group-hover:bg-deep-maroon group-hover:text-on-accent dark:bg-soft-rose/15 dark:text-soft-rose dark:group-hover:bg-soft-rose dark:group-hover:text-bg">
                  {item.icon}
                </span>
                <span className="min-w-0 text-left">
                  <span className="block text-[10px] font-semibold tracking-[0.18em] text-muted transition-colors duration-200 group-hover:text-accent-text dark:group-hover:text-soft-rose">
                    {item.label}
                  </span>
                  <span className="block truncate text-sm font-bold text-ink">
                    {item.value}
                  </span>
                </span>
              </span>

              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent-text dark:group-hover:text-soft-rose"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const appRef = useRef(null)
  const [filter, setFilter] = useState('Semua')
  const [isLoading, setIsLoading] = useState(true)
  const [isCertModalOpen, setIsCertModalOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)

  usePortfolioMotion(appRef, filter)

  const handlePreloaderDone = useCallback(() => {
    setIsLoading(false)
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [])

  return (
    <div
      ref={appRef}
      data-scroll-container
      className="relative h-dvh snap-y snap-mandatory overflow-y-auto scroll-smooth"
    >
      {isLoading && <Preloader onDone={handlePreloaderDone} />}
      <InteractiveBackground />
      <ScrollChrome />
      <InteractiveCursor />
      <Navbar />
      <main
        inert={isCertModalOpen || Boolean(selectedProject)}
        className={`relative z-10 mx-auto max-w-6xl px-4 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 ${
          isLoading ? 'translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <Hero />
        <About />
        <Skills />
        <Projects
          filter={filter}
          onFilterChange={setFilter}
          onSelectProject={setSelectedProject}
        />
        <Education />
        <Certificates onModalChange={setIsCertModalOpen} />
        <Contact />
      </main>
      <div className="relative z-10 snap-start">
        <Footer />
      </div>
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}
