import { Fragment, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { DUR, EASE, MEDIA, STAGGER, gsap, useGSAP } from '../lib/motion.js'
import FlickeringGrid from './magic/FlickeringGrid.jsx'

export default function PageHero({ eyebrow, title, subtitle, breadcrumbs = [], compact = false }) {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MEDIA.motion, () => {
        gsap.fromTo(
          '[data-hero-item]',
          { y: 14, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: DUR.enter, ease: EASE.out, stagger: STAGGER.base },
        )
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_75%_at_70%_0%,black,transparent_78%)]"
      >
        <FlickeringGrid />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[420px] w-[min(860px,140vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(37_99_235/0.11),rgb(4_120_87/0.05)_55%,transparent)] blur-2xl"
      />

      <div
        className={`relative mx-auto max-w-6xl 2xl:max-w-7xl px-5 sm:px-8 ${
          compact ? 'pt-10 pb-10 sm:pt-14 sm:pb-12' : 'pt-14 pb-12 sm:pt-20 sm:pb-16'
        }`}
      >
        {breadcrumbs.length > 0 && (
          <nav aria-label="Ruta de navegación" data-hero-item className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-zinc-500">
              <li>
                <Link to="/" className="transition-ui hover:text-accent">
                  Inicio
                </Link>
              </li>
              {breadcrumbs.map((crumb, idx) => (
                <Fragment key={crumb.label}>
                  <li aria-hidden="true">
                    <ChevronRight className="size-3.5 text-zinc-600" />
                  </li>
                  <li>
                    {crumb.to && idx < breadcrumbs.length - 1 ? (
                      <Link to={crumb.to} className="transition-ui hover:text-accent">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="text-zinc-200">{crumb.label}</span>
                    )}
                  </li>
                </Fragment>
              ))}
            </ol>
          </nav>
        )}

        {eyebrow && (
          <p data-hero-item className="eyebrow">
            <span className="text-accent">~/</span>
            {eyebrow}
          </p>
        )}

        <h1
          data-hero-item
          className={`text-gradient mt-3 max-w-4xl pb-1 font-semibold tracking-tight text-balance ${
            compact
              ? 'text-3xl sm:text-5xl sm:leading-[1.1]'
              : 'text-4xl sm:text-5xl lg:text-6xl lg:leading-[1.08]'
          }`}
        >
          {title}
        </h1>

        {subtitle && (
          <p data-hero-item className="mt-4 max-w-2xl font-mono text-xs text-zinc-500 sm:text-sm">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
