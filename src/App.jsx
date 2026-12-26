import InteractiveBackground from './components/InteractiveBackground.jsx'
import Preloader from './components/Preloader.jsx'
import { useCallback, useRef, useState } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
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

function Hero() {
  return (
    <section
      id="profil"
      className="relative overflow-hidden pt-32 pb-24 md:pt-50 md:pb-32"
    >
      <div className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-10 px-4 sm:px-6 md:flex-row md:justify-between">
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
  const icons = {
    HTML: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 4h16l-1.6 14L12 20l-6.4-2L4 4Z" />
        <path d="m8 9 4 1.5L16 9" />
      </svg>
    ),
    CSS: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 4h16l-1.6 14L12 20l-6.4-2L4 4Z" />
        <path d="M8.5 9h7l-.5 5-3 1-3-1" />
      </svg>
    ),
    JavaScript: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M11 11v5a2 2 0 0 1-3 1.7M16.5 11.5a1.8 1.8 0 0 0-2.5 0c0 2 3 1.5 3 3.5a2 2 0 0 1-3.2 1.6" />
      </svg>
    ),
    'Tailwind CSS': (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M6.5 11.5C7.6 8.8 9.6 7.5 12.2 7.5c3.2 0 3.6 2.4 5.8 2.7 1.2.1 2.2-.4 3-1.7-1.1 2.7-3.1 4-5.7 4-3.2 0-3.6-2.4-5.8-2.7-1.2-.1-2.2.4-3 1.7Z" />
        <path d="M3 16.5c1.1-2.7 3.1-4 5.7-4 3.2 0 3.6 2.4 5.8 2.7 1.2.1 2.2-.4 3-1.7-1.1 2.7-3.1 4-5.7 4-3.2 0-3.6-2.4-5.8-2.7-1.2-.1-2.2.4-3 1.7Z" />
      </svg>
    ),
    React: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9" ry="3.7" />
        <ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(120 12 12)" />
      </svg>
    ),
    Figma: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M9 4h6a3 3 0 0 1 0 6H9a3 3 0 0 1 0-6Z" />
        <path d="M9 10h3v6a3 3 0 1 1-3-3v-3Z" />
        <circle cx="15" cy="13" r="3" />
      </svg>
    ),
    Flutter: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M14.5 3 5 12.5l3.5 3.5L21.5 3h-7Z" />
        <path d="m11 14 3.5 3.5L21 11h-6.5L11 14Z" />
        <path d="m11 14 3.5 6.5H21L14.5 14" />
      </svg>
    ),
    Dart: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M6 6h9l5 5v9H11l-5-5V6Z" />
        <path d="M15 6v5h5" />
      </svg>
    ),
    PHP: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <ellipse cx="12" cy="12" rx="9.5" ry="5.5" />
        <path d="M7.5 13.5v-3h2a1.5 1.5 0 0 1 0 3h-2Zm4.5 0v-3m0 1.5h2.5m0-1.5v3m2.5 0v-3h2a1.5 1.5 0 0 1 0 3h-2Z" />
      </svg>
    ),
    MySQL: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <ellipse cx="12" cy="6.5" rx="7" ry="3" />
        <path d="M5 6.5v11c0 1.7 3.1 3 7 3s7-1.3 7-3v-11" />
        <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
      </svg>
    ),
    Firebase: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M5.5 18.5 8 4.5l4.2 5.5L16.5 7l2 11.5L12 21.5l-6.5-3Z" />
      </svg>
    ),
    Python: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M7.5 11V7.5A3.5 3.5 0 0 1 11 4h2a3.5 3.5 0 0 1 3.5 3.5V10h-6" />
        <path d="M16.5 13v3.5A3.5 3.5 0 0 1 13 20h-2a3.5 3.5 0 0 1-3.5-3.5V14h6" />
      </svg>
    ),
    'Google Colab': (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="8.5" cy="12" r="4.5" />
        <circle cx="15.5" cy="12" r="4.5" />
      </svg>
    ),
    'Git/GitHub': (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="5.5" r="2" />
        <circle cx="7.5" cy="18.5" r="2" />
        <circle cx="16.5" cy="13.5" r="2" />
        <path d="M12 7.5v9m0-5 3 1.5m-3-1.5-3.2 5.2" />
      </svg>
    ),
    Linux: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3.5c-2.6 0-4.2 2.4-4.2 5.6 0 2.5-1.6 4.4-2.3 6.2-.5 1.3.3 2.7 1.7 3.1 1.6.5 3.1 2.1 4.8 2.1s3.2-1.6 4.8-2.1c1.4-.4 2.2-1.8 1.7-3.1-.7-1.8-2.3-3.7-2.3-6.2 0-3.2-1.6-5.6-4.2-5.6Z" />
        <circle cx="10.2" cy="9.5" r="0.8" fill="currentColor" stroke="none" />
        <circle cx="13.8" cy="9.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  }

  return icons[name] ?? (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="7" />
    </svg>
  )
}

function Skills() {
  return (
    <section id="kemampuan" data-section className="border-t border-line py-14 md:py-16">
      <div data-anim>
        <SectionHeading eyebrow="Kemampuan" title="Teknologi yang saya pakai" />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <article
            key={group.title}
            data-anim
            className="group relative overflow-hidden rounded-2xl border border-line bg-surface/85 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-text/55 hover:bg-surface-2/80 hover:shadow-[0_18px_36px_-18px_rgb(122_20_26/0.55)] dark:bg-surface/65 dark:hover:bg-surface"
          >
            <div className="mb-4 flex items-center justify-between border-b border-line/80 pb-3">
              <div className="border-l-2 border-deep-maroon pl-3">
                <h3 className="text-lg font-bold tracking-tight">{group.title}</h3>
              </div>
              <span className="h-2 w-2 rounded-full bg-accent/50 transition-transform duration-300 group-hover:scale-150 group-hover:bg-soft-rose" />
            </div>

            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="group/item inline-flex items-center gap-2 rounded-xl border border-line/80 bg-bg/80 px-3 py-1.5 text-xs font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-deep-maroon/60 hover:bg-accent hover:text-on-accent dark:hover:border-soft-rose/60 dark:hover:bg-soft-rose dark:hover:text-bg"
                >
                  <span className="text-accent-text transition-colors duration-200 group-hover/item:text-current dark:text-soft-rose">
                    <SkillLogo name={item} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

function Projects({ filter, onFilterChange }) {
  const visible = filter === 'Semua' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="proyek" data-section className="py-20 md:py-24">
      <div data-anim>
        <SectionHeading eyebrow="Proyek" title="Yang pernah saya kerjakan" />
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
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((project) => (
          <div key={project.title} data-anim>
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </section>
  )
}

function Education() {
  return (
    <section id="pendidikan" data-section className="py-14">
      <div data-anim>
        <SectionHeading eyebrow="Pendidikan" title="Pendidikan" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <article data-anim className="card dot-pattern hover:-translate-y-1 hover:shadow-md">
          <p className="text-sm font-semibold text-accent-text">{education.period}</p>
          <h3 className="mt-2 text-2xl font-bold">{education.degree}</h3>
          <p className="mt-2 text-muted">{education.school} · {education.city}</p>
        </article>
        <article data-anim className="card hover:-translate-y-1 hover:shadow-md">
          <p className="text-sm font-semibold text-accent-text">{experience.period}</p>
          <h3 className="mt-2 text-2xl font-bold">{experience.role}</h3>
          <p className="mt-2 text-muted">{experience.place}</p>
        </article>
      </div>
    </section>
  )
}

function Certificates() {
  const items = certificates.filter((item) => item.title?.trim())
  if (!items.length) return null

  return (
    <section id="sertifikat" data-section className="py-14 md:py-16">
      <div data-anim>
        <SectionHeading eyebrow="Sertifikat" title="Publikasi & kegiatan" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <article key={item.title} data-anim className="card flex flex-col gap-3 hover:-translate-y-1 hover:shadow-md">
            <p className="pill self-start text-xs font-semibold">{item.category}</p>
            <h3 className="text-lg font-bold">{item.title}</h3>
            <p className="text-sm font-medium text-accent-text">
              {[item.year, item.issuer].filter(Boolean).join(' · ')}
            </p>
            <p className="text-sm leading-relaxed text-muted">{item.summary}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

const emptyForm = { name: '', email: '', message: '' }

function validate({ name, email, message }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Nama wajib diisi.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Masukkan alamat email yang valid.'
  if (message.trim().length < 10) errors.message = 'Pesan minimal 10 karakter.'
  return errors
}

function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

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

  const emailUrl = profile.email
    ? `mailto:${profile.email.trim()}?subject=${encodeURIComponent('Pesan dari portofolio')}`
    : ''

  const contactItems = [
    emailUrl && {
      key: 'email',
      label: 'EMAIL',
      value: profile.email,
      href: emailUrl,
      external: false,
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

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
    setSent(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    const subject = encodeURIComponent(`Pesan portofolio dari ${form.name.trim()}`)
    const body = encodeURIComponent(`${form.message.trim()}\n\nBalas ke: ${form.email.trim()}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="kontak" data-section className="border-t border-line pt-16 pb-20 md:pt-20 md:pb-24">
      <div className="grid gap-x-8 gap-y-5 lg:grid-cols-12 lg:items-start">
        <div data-anim className="space-y-3 lg:col-span-5">
          <h2 className="text-3xl font-extrabold tracking-tight">Mari Berkolaborasi</h2>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Terbuka untuk diskusi proyek web, mobile, UI/UX, atau eksperimen ML.
          </p>
        </div>

        <div className="hidden lg:block lg:col-span-7" aria-hidden="true" />

        <div data-anim className="lg:col-span-5">
          <div data-contact-stack className="contact-stack">
            {contactItems.map((item) => (
              <a
                key={item.key}
                data-contact-row
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                aria-label={item.label}
                className="contact-row-card group"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/12 text-accent-text transition group-hover:bg-deep-maroon group-hover:text-on-accent dark:bg-soft-rose/15">
                  {item.icon}
                </span>
                <span className="contact-row-meta text-left">
                  <div>
                    <span className="block text-[10px] font-semibold tracking-[0.18em] text-muted">
                      {item.label}
                    </span>
                    <span className="block text-sm font-bold text-ink">
                      {item.value}
                    </span>
                  </div>
                </span>
              </a>
            ))}
          </div>
        </div>

        <form
          data-anim
          onSubmit={handleSubmit}
          noValidate
          className="card flex flex-col justify-between gap-4 p-6 lg:col-span-7 lg:min-h-full"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-xs font-semibold">Nama</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Nama kamu"
                value={form.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                className="w-full rounded-xl border border-line bg-bg px-3.5 py-2.5 text-sm aria-invalid:border-accent-text"
              />
              {errors.name && <p className="mt-1 text-xs text-accent-text">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-xs font-semibold">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="nama@email.com"
                value={form.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                className="w-full rounded-xl border border-line bg-bg px-3.5 py-2.5 text-sm aria-invalid:border-accent-text"
              />
              {errors.email && <p className="mt-1 text-xs text-accent-text">{errors.email}</p>}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="mb-1.5 block text-xs font-semibold">Pesan</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Ceritakan singkat proyek atau pertanyaan..."
                value={form.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                className="w-full rounded-xl border border-line bg-bg px-3.5 py-2.5 text-sm aria-invalid:border-accent-text"
              />
              {errors.message && <p className="mt-1 text-xs text-accent-text">{errors.message}</p>}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button type="submit" className="btn btn-primary">Kirim Email</button>
            {sent && (
              <p role="status" className="text-xs text-muted">
                Aplikasi email akan terbuka. Tekan kirim di sana untuk menyelesaikan.
              </p>
            )}
          </div>
        </form>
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
    <div ref={appRef} className="relative min-h-screen">
      {isLoading && <Preloader onDone={handlePreloaderDone} />}
      <InteractiveBackground />
      <ScrollChrome />
      <InteractiveCursor />
      <Navbar />
      <main
        className={`relative z-10 mx-auto max-w-6xl px-4 transition-all duration-700 ease-out sm:px-6 ${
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
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  )
}
