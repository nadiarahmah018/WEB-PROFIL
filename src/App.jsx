import { useEffect, useRef, useState } from 'react'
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

const TYPING_PHRASE = 'Mahasiswa Informatika'

function TypingRoleLoop() {
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setText(TYPING_PHRASE)
      return
    }

    let delay = isDeleting ? 42 : 75
    if (!isDeleting && text === TYPING_PHRASE) {
      delay = 1400
    } else if (isDeleting && text === '') {
      delay = 380
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (text.length < TYPING_PHRASE.length) {
          setText(TYPING_PHRASE.slice(0, text.length + 1))
        } else {
          setIsDeleting(true)
        }
      } else if (text.length > 0) {
        setText(text.slice(0, -1))
      } else {
        setIsDeleting(false)
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [text, isDeleting])

  return (
    <p data-hero className="mt-4 min-h-[1.85rem] text-xl font-semibold text-accent-text">
      <span className="rounded-md bg-accent/10 px-2 py-0.5 dark:bg-soft-rose/15">
        {text}
      </span>
      <span className="typing-cursor" aria-hidden="true" />
    </p>
  )
}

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

          <TypingRoleLoop />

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

function Skills() {
  return (
    <section id="kemampuan" data-section className="border-t border-line py-14">
      <div data-anim>
        <SectionHeading eyebrow="Kemampuan" title="Teknologi yang saya pakai" />
      </div>
      <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            data-anim
            className="rounded-2xl border border-line/70 bg-surface-2/60 p-5 transition duration-200 hover:-translate-y-1 hover:border-accent-text/45 hover:shadow-md dark:bg-surface/60"
          >
            <div className="mb-3 border-l-2 border-deep-maroon pl-3">
              <h3 className="text-base font-bold">{group.title}</h3>
            </div>
            <ul className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <li key={item} className="pill text-xs">{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

function Projects({ filter, onFilterChange }) {
  const visible = filter === 'Semua' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="proyek" data-section className="py-16">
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
    <section id="pendidikan" data-section className="py-16">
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
    <section id="sertifikat" data-section className="py-16">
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
    <section id="kontak" data-section className="border-t border-line py-14">
      <div className="grid gap-x-8 gap-y-5 lg:grid-cols-12 lg:items-start">
        {/* Baris kiri: judul + deskripsi */}
        <div data-anim className="space-y-3 lg:col-span-5">
          <h2 className="text-3xl font-extrabold tracking-tight">Mari Berkolaborasi</h2>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Terbuka untuk diskusi proyek web, mobile, UI/UX, atau eksperimen ML.
          </p>
        </div>

        {/* Spacer di desktop supaya kolom kanan tidak sejajar dengan judul */}
        <div className="hidden lg:block lg:col-span-7" aria-hidden="true" />

        {/* Kiri bawah: daftar kontak */}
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

        {/* Kanan bawah: form sejajar penuh dengan blok kartu kontak */}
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

  usePortfolioMotion(appRef, filter)

  return (
    <div ref={appRef}>
      <ScrollChrome />
      <InteractiveCursor />
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <Hero />
        <Skills />
        <Projects filter={filter} onFilterChange={setFilter} />
        <Education />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
