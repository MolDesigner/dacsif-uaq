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
            { scale: 1.045, opacity: 0.2 },
            { scale: 1, opacity: 1, duration: 0.9, ease: EASE.soft },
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
    ? 'flex min-h-[340px] flex-col justify-center pt-16 pb-24 sm:min-h-[430px] sm:pt-24 sm:pb-28'
    : compact
      ? 'flex min-h-[230px] flex-col justify-center pt-10 pb-16 sm:min-h-[270px] sm:pt-14 sm:pb-20'
      : 'flex min-h-[260px] flex-col justify-center pt-14 pb-20 sm:min-h-[320px] sm:pt-18 sm:pb-24'

  const hasPhoto = Boolean(image)

  return (
    <section ref={root} className="relative overflow-hidden">
      {/* Fotografía en alta resolución nítida y viva + velo editorial + fundido inferior al lienzo */}
      {hasPhoto && (
        <div aria-hidden="true" data-hero-bg className="pointer-events-none absolute inset-0 bg-[#0b1322] select-none">
          <img
            src={image}
            alt=""
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="async"
            style={{ opacity: 'var(--hero-img-opacity)' }}
            className={`h-full w-full scale-[1.01] object-cover blur-[0.8px] saturate-[0.95] ${imagePosition}`}
          />
          <div className="absolute inset-0" style={{ background: 'var(--hero-scrim-x)' }} />
          <div className="absolute inset-0" style={{ background: 'var(--hero-fade-bottom)' }} />
        </div>
      )}

      {/* Retícula sutil y destello espectral */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_75%_at_75%_0%,black,transparent_78%)] ${
          hasPhoto ? 'opacity-35' : 'opacity-80'
        }`}
      >
        <FlickeringGrid color={hasPhoto ? '125, 211, 252' : undefined} />
      </div>

      <div className={`relative mx-auto max-w-6xl 2xl:max-w-7xl px-5 sm:px-8 ${paddingClass}`}>
        {breadcrumbs.length > 0 && (
          <nav aria-label="Ruta de navegación" data-hero-item className="mb-4">
            <ol
              className={`flex flex-wrap items-center gap-1.5 font-mono text-xs ${
                hasPhoto ? 'text-slate-200/80' : 'text-zinc-500'
              }`}
            >
              <li>
                <Link to="/" className={`transition-ui ${hasPhoto ? 'hover:text-white' : 'hover:text-accent'}`}>
                  Inicio
                </Link>
              </li>
              {breadcrumbs.map((crumb, idx) => (
                <Fragment key={crumb.label}>
                  <li aria-hidden="true">
                    <ChevronRight className={`size-3.5 ${hasPhoto ? 'text-slate-300/60' : 'text-zinc-600'}`} />
                  </li>
                  <li>
                    {crumb.to && idx < breadcrumbs.length - 1 ? (
                      <Link
                        to={crumb.to}
                        className={`transition-ui ${hasPhoto ? 'hover:text-white' : 'hover:text-accent'}`}
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className={hasPhoto ? 'font-medium text-white' : 'text-zinc-200'}>{crumb.label}</span>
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
            className={`inline-flex w-fit items-center gap-2 rounded-full border py-1 pr-3.5 pl-2 font-mono text-xs backdrop-blur-md ${
              hasPhoto
                ? 'border-white/20 bg-slate-950/50 text-slate-100'
                : 'border-line bg-surface/80 text-zinc-300'
            }`}
          >
            <span className="flex size-4 items-center justify-center">
              <span className={`size-1.5 rounded-full ${hasPhoto ? 'bg-sky-400' : 'bg-accent'}`} />
            </span>
            {badge}
          </span>
        )}

        {eyebrow && (
          <p
            data-hero-item
            className={`font-mono text-[13px] ${hasPhoto ? 'text-slate-200/90' : 'eyebrow'}`}
          >
            <span className={hasPhoto ? 'text-sky-300' : 'text-accent'}>~/</span>
            {eyebrow}
          </p>
        )}

        <h1
          data-hero-item
          className={`mt-3.5 max-w-4xl pb-1 font-semibold tracking-tight text-balance ${
            hasPhoto
              ? 'text-white drop-shadow-[0_2px_22px_rgba(5,8,15,0.5)]'
              : 'text-gradient'
          } ${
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
          <p
            data-hero-item
            className={`mt-3.5 max-w-2xl font-mono text-xs sm:text-sm ${
              hasPhoto ? 'text-slate-100/90 drop-shadow-[0_1px_12px_rgba(5,8,15,0.65)]' : 'text-zinc-400'
            }`}
          >
            {subtitle}
          </p>
        )}

        {large && (
          <div
            data-hero-item
            aria-hidden="true"
            className="mt-7 h-0.5 max-w-xs rounded-full bg-gradient-to-r from-sky-400 via-emerald-300 to-transparent"
          />
        )}
      </div>
    </section>
  )
}
