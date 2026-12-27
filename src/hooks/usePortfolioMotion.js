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
      const sections = Array.from(root.querySelectorAll('[data-section]'))
      sections.forEach((section) => {
        if (section.id === 'profil') return

        const targets = Array.from(section.querySelectorAll('[data-anim]'))
        if (!targets.length) return

        gsap.set(targets, { opacity: 0, y: 58 })

        ScrollTrigger.batch(targets, {
          scroller: root,
          start: 'top 86%',
          batchMax: 3,
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 1.15,
              stagger: { each: 0.18, ease: 'sine.out' },
              ease: 'expo.out',
              clearProps: 'transform',
            })
          },
        })
      })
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
    }, rootRef)
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 120)
    return () => {
      window.clearTimeout(t)
      ctx.revert()
      if (prevDefaults) ScrollTrigger.defaults(prevDefaults)
    }
  }, [rootRef, filterKey])
}
