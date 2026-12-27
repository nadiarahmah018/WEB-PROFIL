import InteractiveBackground from './components/InteractiveBackground.jsx'
import Preloader from './components/Preloader.jsx'
import { useCallback, useEffect, useRef, useState } from 'react'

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
  siFirebase,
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
  Firebase: {
    icon: siFirebase,
    color: `#${siFirebase.hex}`,
    bgHover: `#${siFirebase.hex}`,
    textHover: '#2A1800',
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
  return (
    <section
      id="profil"
      className={`relative overflow-hidden ${SECTION_STAGE} pt-28`}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col-reverse items-center gap-10 px-4 sm:px-6 md:flex-row md:justify-between">
        <div className="max-w-xl">
          <p data-hero className="text-lg text-muted">Halo, saya</p>
          <h1 data-hero className="mt-2 text-5xl font-extrabold tracking-tight md:text-6xl lg:text-7xl">
            {profile.name}
          </h1>

          <p
            data-hero
            className="role-glow mt-4 text-xl font-semibold text-accent-text"
          >
            Mahasiswa Informatika
          </p>

          <p data-hero className="mt-6 text-lg leading-relaxed text-muted">
            Mahasiswa semester 5 S1 Informatika Universitas Mulawarman dengan minat pada
            pengembangan website, aplikasi mobile, dan machine learning.
          </p>
          <div data-hero className="mt-8 flex flex-wrap gap-3">
            <a href="#proyek" className="btn btn-primary">Lihat Proyek</a>
            <a href="#kontak" className="btn btn-ghost">Hubungi Saya</a>
          </div>
        </div>

        <div
          data-hero
          className="relative flex h-64 w-64 shrink-0 items-center justify-center sm:h-72 sm:w-72 lg:h-80 lg:w-80"
        >
          <div
            aria-hidden="true"
            className="orbit-frame-spin absolute inset-0 rounded-full p-1.25"
            style={{
              background:
                'conic-gradient(from 0deg, #7a141a, #eaa2a7, #6b1d26, #7a141a)',
            }}
          >
            <div className="h-full w-full rounded-full bg-bg" />

            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold text-on-accent shadow">
              <span className="orbit-counter-spin inline-block">IF</span>
            </span>
            <span className="absolute bottom-6 -left-1.5 h-4 w-4 rounded-full border-2 border-bg bg-soft-rose shadow" />
            <span className="absolute top-1/3 -right-1.5 h-3.5 w-3.5 rounded-full border-2 border-bg bg-deep-maroon shadow" />
          </div>

          <div className="relative z-10 h-[calc(100%-22px)] w-[calc(100%-22px)] overflow-hidden rounded-full bg-surface-2 shadow-xl">
            <img
              src={profile.photo}
              alt={`Foto ${profile.name}`}
              className="h-full w-full object-cover object-top"
            />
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

function Projects({ filter, onFilterChange }) {
  const visible = filter === 'Semua' ? projects : projects.filter((p) => p.category === filter)
  const trackRef = useRef(null)
  const viewportRef = useRef(null)
  const [offset, setOffset] = useState(0)
  const [visibleCount, setVisibleCount] = useState(3)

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

  const maxOffset = Math.max(0, visible.length - visibleCount)

  const getStep = useCallback(() => {
    const firstCard = trackRef.current?.firstElementChild
    if (!firstCard) return 0
    const gap = 20
    return firstCard.getBoundingClientRect().width + gap
  }, [])

  const scrollToOffset = useCallback(
    (nextIndex, behavior = 'smooth') => {
      const viewport = viewportRef.current
      if (!viewport) return
      const clamped = Math.max(0, Math.min(nextIndex, maxOffset))
      setOffset(clamped)
      viewport.scrollTo({
        left: clamped * getStep(),
        behavior,
      })
    },
    [maxOffset, getStep],
  )

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    viewport.scrollTo({ left: 0, behavior: 'auto' })
    setOffset(0)
  }, [filter, visibleCount])

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    let rafId = 0
    const onScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        const step = getStep()
        if (!step) return
        const nextIdx = Math.max(0, Math.min(maxOffset, Math.round(viewport.scrollLeft / step)))
        setOffset(nextIdx)
      })
    }

    viewport.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      viewport.removeEventListener('scroll', onScroll)
    }
  }, [getStep, maxOffset])

  return (
    <section id="proyek" data-section className={SECTION_STAGE}>
      <div data-anim className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow="SCENE 02 · 00:15" title="PROYEK" />

        {visible.length > visibleCount && (
          <div className="mb-6 flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToOffset(offset - 1)}
              disabled={offset === 0}
              aria-label="Poster proyek sebelumnya"
              className="btn btn-ghost h-10 w-10 p-0! disabled:opacity-35"
            >
              ←
            </button>
            <span className="px-2 text-xs font-semibold tracking-widest text-muted">
              {offset + 1}–{Math.min(visible.length, offset + visibleCount)} / {visible.length}
            </span>
            <button
              type="button"
              onClick={() => scrollToOffset(offset + 1)}
              disabled={offset >= maxOffset}
              aria-label="Poster proyek berikutnya"
              className="btn btn-ghost h-10 w-10 p-0! disabled:opacity-35"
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
        className="snap-x snap-mandatory overflow-x-auto pb-2 [scrollbar-none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        <div ref={trackRef} className="flex gap-5">
          {visible.map((project) => (
            <div
              key={project.title}
              className="w-full shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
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

function Certificates() {
  const items = certificates.filter((item) => item.title?.trim())
  if (!items.length) return null

  return (
    <section id="sertifikat" data-section className={SECTION_STAGE}>
      <div data-anim>
        <SectionHeading eyebrow="SCENE 04 · 00:55" title="SERTIFIKAT" />
      </div>
      <div className="divide-y divide-line border-y border-line">
        {items.map((cert) => (
          <div
            key={cert.id}
            data-anim
            className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
          >
            <div className="min-w-0">
              <h3 className="truncate text-sm font-medium text-ink sm:text-base">
                {cert.title}
              </h3>
              <p className="text-xs text-muted">{cert.issuer}</p>
            </div>
            <span className="shrink-0 text-xs text-muted sm:text-sm">
              {cert.year}
            </span>
          </div>
        ))}
      </div>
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
          <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.84c.85 0 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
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
        <div data-anim className="space-y-3 lg:col-span-5">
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
        className={`relative z-10 mx-auto max-w-6xl px-4 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 ${
          isLoading ? 'translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <Hero />
        <Skills />
        <Projects filter={filter} onFilterChange={setFilter} />
        <Education />
        <Certificates />
        <Contact />
      </main>
      <div className="relative z-10 snap-start">
        <Footer />
      </div>
    </div>
  )
}
