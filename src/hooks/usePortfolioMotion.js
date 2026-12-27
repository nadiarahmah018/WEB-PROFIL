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

    const prevDefaults = ScrollTrigger.defaults({ scroller: root })

    const ctx = gsap.context(() => {
      const contactStack = root.querySelector('[data-contact-stack]')
      const contactRows = Array.from(root.querySelectorAll('[data-contact-row]'))
      if (contactStack && contactRows.length) {
        ScrollTrigger.create({
          scroller: root,
          trigger: contactStack,
          start: 'top 86%',
          once: true,
          onEnter: () => {
            const firstRects = contactRows.map((el) => el.getBoundingClientRect())

            contactStack.classList.add('is-vertical')
            contactStack.classList.add('is-expanded')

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

      gsap.to('[data-float]', {
        y: -14,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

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
              scroller: root,
              trigger: section,
              start: 'top 95%',
              once: true,
            },
          },
        )
      })

      const projectsGrid = root.querySelector('#proyek .grid')
      if (projectsGrid) {
        gsap.fromTo(
          projectsGrid,
          { y: 24 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              scroller: root,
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
      if (prevDefaults) ScrollTrigger.defaults(prevDefaults)
    }
  }, [rootRef, filterKey])
}
