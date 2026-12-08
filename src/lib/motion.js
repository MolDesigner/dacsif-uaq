import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, CustomEase)

export const EASE = {
  out: CustomEase.create('ui-out', '0.23,1,0.32,1'),
  inOut: CustomEase.create('ui-in-out', '0.77,0,0.175,1'),
  soft: CustomEase.create('ui-soft', '0.16,1,0.3,1'),
}

export const DUR = {
  exit: 0.18,
  swap: 0.45,
  enter: 0.5,
  reveal: 0.6,
  scroll: 0.7,
  fade: 0.15,
}

export const STAGGER = { tight: 0.05, base: 0.07 }

export const MEDIA = {
  motion: '(prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
}

/* Revelado seguro para navegación SPA multipágina (siguiendo gsap-react):
   - Lo visible al montar entra de inmediato.
   - Lo diferido usa contextSafe() dentro de IntersectionObserver para que GSAP
     revierta y limpie automáticamente cualquier tween al desmontar la ruta. */
export function useReveal(scope) {
  useGSAP(
    (_, contextSafe) => {
      const root = scope.current
      if (!root) return
      const items = gsap.utils.toArray('[data-reveal]', root)
      if (!items.length) return

      const reduce = window.matchMedia(MEDIA.reduce).matches
      if (reduce) {
        gsap.set(items, { y: 0, autoAlpha: 1 })
        return
      }

      const immediate = []
      const deferred = []
      const vh = window.innerHeight || 800

      for (const el of items) {
        const rect = el.getBoundingClientRect()
        if (rect.top < vh * 0.98) immediate.push(el)
        else deferred.push(el)
      }

      if (immediate.length) {
        gsap.fromTo(
          immediate,
          { y: 16, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: DUR.scroll, ease: EASE.soft, stagger: 0.07, overwrite: true },
        )
      }

      if (!deferred.length) return

      gsap.set(deferred, { y: 18, autoAlpha: 0 })

      const revealBatch = contextSafe((entering) => {
        gsap.to(entering, {
          y: 0,
          autoAlpha: 1,
          duration: DUR.scroll,
          ease: EASE.soft,
          stagger: 0.07,
          overwrite: true,
        })
      })

      const io = new IntersectionObserver(
        (entries) => {
          const entering = []
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entering.push(entry.target)
              io.unobserve(entry.target)
            }
          }
          if (entering.length) revealBatch(entering)
        },
        { rootMargin: '0px 0px -2% 0px', threshold: 0.01 },
      )

      deferred.forEach((el) => io.observe(el))

      return () => io.disconnect()
    },
    { scope },
  )
}

export { gsap, useGSAP }
