import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger, CustomEase)

if (typeof window !== 'undefined' && 'ResizeObserver' in window) {
  let pending = 0
  new ResizeObserver(() => {
    clearTimeout(pending)
    pending = setTimeout(() => ScrollTrigger.refresh(), 200)
  }).observe(document.body)
}

export const EASE = {
  out: CustomEase.create('ui-out', '0.23,1,0.32,1'),
  inOut: CustomEase.create('ui-in-out', '0.77,0,0.175,1'),
  soft: CustomEase.create('ui-soft', '0.16,1,0.3,1'),
}

export const DUR = {
  exit: 0.18,
  swap: 0.45,
  enter: 0.55,
  reveal: 0.65,
  scroll: 0.85,
  fade: 0.15,
}

export const STAGGER = { tight: 0.05, base: 0.07 }

export const MEDIA = {
  motion: '(prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
}

export function useReveal(scope) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MEDIA.motion, () => {
        const items = gsap.utils.toArray('[data-reveal]', scope.current)
        if (!items.length) return
        gsap.set(items, { y: 22, autoAlpha: 0 })
        ScrollTrigger.batch(items, {
          start: 'clamp(top 94%)',
          once: true,
          interval: 0.08,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              autoAlpha: 1,
              duration: DUR.scroll,
              ease: EASE.soft,
              stagger: 0.08,
              overwrite: true,
            }),
        })
      })
    },
    { scope },
  )
}

export { gsap, ScrollTrigger, useGSAP }
