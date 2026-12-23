import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function usePortfolioMotion(rootRef, filterKey) {
  useEffect(() => {
    const root = rootRef?.current
    if (!root) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      gsap.set(root.querySelectorAll('[data-anim], [data-hero]'), {
        opacity: 1,
        y: 0,
        clearProps: 'all',
      })
      return
    }

    const ctx = gsap.context(() => {
   const contactStack = root.querySelector('[data-contact-stack]')
const contactRows = Array.from(root.querySelectorAll('[data-contact-row]'))
if (contactStack && contactRows.length) {
  ScrollTrigger.create({
    trigger: contactStack,
    start: 'top 86%',
    once: true,
    onEnter: () => {
      // 1. Rekam posisi awal (horizontal)
      const firstRects = contactRows.map((el) => el.getBoundingClientRect())

      // 2. Ubah ke vertikal & buka kartu dari atas
      contactStack.classList.add('is-vertical')
      contactStack.classList.add('is-expanded')

      // 3. Animasi FLIP ke posisi vertikal baru
      const lastRects = contactRows.map((el) => el.getBoundingClientRect())
      contactRows.forEach((el, i) => {
        const dx = firstRects[i].left - lastRects[i].left
        const dy = firstRects[i].top - lastRects[i].top
        gsap.fromTo(
          el,
          { x: dx, y: dy },
          {
            x: 0,
            y: 0,
            duration: 0.75,
            delay: i * 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
          },
        )
      })
    },
  })
}
      
      // 1. Hero entrance (pasti kelihatan saat buka)
      gsap.fromTo(
        '[data-hero]',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
        },
      )

      // 2. Continuous floating pada foto profil
      gsap.to('[data-float]', {
        y: -14,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      // 3. Scroll reveal per section (lebih toleran supaya tidak nyangkut di opacity 0)
      root.querySelectorAll('[data-section]').forEach((section) => {
        const items = section.querySelectorAll('[data-anim]')
        if (!items.length) return

        gsap.fromTo(
          items,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: section,
              start: 'top 95%',
              once: true,
            },
          },
        )
      })

      // 4. Parallax scrub saat scroll (pasti gerak mengikuti posisi scroll)
      const projectsGrid = root.querySelector('#proyek .grid')
      if (projectsGrid) {
        gsap.fromTo(
          projectsGrid,
          { y: 24 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: '#proyek',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        )
      }
    }, rootRef)

    const t = window.setTimeout(() => ScrollTrigger.refresh(), 100)

    return () => {
      window.clearTimeout(t)
      ctx.revert()
    }
  }, [rootRef, filterKey])
}
