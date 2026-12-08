import { Fragment, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { DUR, EASE, MEDIA, STAGGER, gsap, useGSAP } from '../lib/motion.js'
import FlickeringGrid from './magic/FlickeringGrid.jsx'

export default function PageHero({
  eyebrow,
  badge,
  title,
  subtitle,
  breadcrumbs = [],
  image,
  imagePosition = 'object-center',
  compact = false,
  large = false,
}) {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MEDIA.motion, () => {
        if (image) {
          gsap.fromTo(
            '[data-hero-bg]',
            { scale: 1.045, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.95, ease: EASE.soft },
          )
        }
        gsap.fromTo(
          '[data-hero-item]',
          { y: 14, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: DUR.enter, ease: EASE.out, stagger: STAGGER.base },
        )
      })
    },
    { scope: root },
  )

  const paddingClass = large
    ? 'pt-20 pb-16 sm:pt-28 sm:pb-24'
    : compact
      ? 'pt-12 pb-12 sm:pt-16 sm:pb-14'
      : 'pt-16 pb-14 sm:pt-22 sm:pb-18'

  return (
    <section ref={root} className="relative overflow-hidden">
      {/* Fotografía de alta resolución desvanecida al fondo */}
      {image && (
        <div aria-hidden="true" data-hero-bg className="pointer-events-none absolute inset-0 select-none">
          <img
            src={image}
            alt=""
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="async"
            style={{ opacity: 'var(--hero-img-opacity)' }}
            className={`h-full w-full object-cover saturate-[1.08] ${imagePosition}`}
          />
          <div className="absolute inset-0" style={{ background: 'var(--hero-veil-x)' }} />
          <div className="absolute inset-0" style={{ background: 'var(--hero-veil-y)' }} />
        </div>
      )}

      {/* Retícula atmosférica y halo sutil (sistema moldesigner-portfolio) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_75%_75%_at_75%_0%,black,transparent_78%)]"
      >
        <FlickeringGrid />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[420px] w-[min(880px,140vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(37_99_235/0.11),rgb(4_120_87/0.05)_55%,transparent)] blur-2xl"
      />

      <div className={`relative mx-auto max-w-6xl 2xl:max-w-7xl px-5 sm:px-8 ${paddingClass}`}>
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

        {badge && (
          <span
            data-hero-item
            translate="no"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 py-1 pr-3.5 pl-2 font-mono text-xs text-zinc-300 backdrop-blur-md"
          >
            <span className="flex size-4 items-center justify-center">
              <span className="size-1.5 rounded-full bg-accent" />
            </span>
            {badge}
          </span>
        )}

        {eyebrow && (
          <p data-hero-item className="eyebrow">
            <span className="text-accent">~/</span>
            {eyebrow}
          </p>
        )}

        <h1
          data-hero-item
          className={`text-gradient mt-4 max-w-4xl pb-1 font-semibold tracking-tight text-balance ${
            large
              ? 'text-4xl sm:text-6xl lg:text-[4rem] lg:leading-[1.06]'
              : compact
                ? 'text-3xl sm:text-5xl sm:leading-[1.1]'
                : 'text-4xl sm:text-5xl lg:text-6xl lg:leading-[1.08]'
          }`}
        >
          {title}
        </h1>

        {subtitle && (
          <p data-hero-item className="mt-4 max-w-2xl font-mono text-xs text-zinc-400 sm:text-sm">
            {subtitle}
          </p>
        )}

        {large && <div data-hero-item className="spectrum-line mt-8 max-w-xs" aria-hidden="true" />}
      </div>
    </section>
  )
}
