import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, BookOpen, Building2, GraduationCap, Mail, Microscope, Smile } from 'lucide-react'
import { CONTACT_INFO } from '../data/contact.js'
import { DUR, EASE, MEDIA, STAGGER, gsap, useGSAP, useReveal } from '../lib/motion.js'
import FlickeringGrid from '../components/magic/FlickeringGrid.jsx'
import MagicCard from '../components/magic/MagicCard.jsx'

const CONTENT_CARDS = [
  {
    icon: BookOpen,
    title: 'Contenidos de las asignaturas impartidas en la FQ-UAQ u otras instituciones',
    eyebrow: '~/asignaturas',
    to: '/asignaturas',
  },
  {
    icon: GraduationCap,
    title: 'Materiales de cursos y talleres impartidos',
    eyebrow: '~/cursos-talleres',
    to: '/cursos-talleres',
  },
  {
    icon: Microscope,
    title: 'Línea de investigación y proyectos en ejecución',
    eyebrow: '~/investigacion',
    to: '/investigacion',
  },
]

export default function HomePage() {
  const heroRef = useRef(null)
  const bodyRef = useRef(null)
  useReveal(bodyRef)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MEDIA.motion, () => {
        gsap.fromTo(
          '[data-home-hero]',
          { y: 16, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: DUR.enter, ease: EASE.out, stagger: STAGGER.base },
        )
      })
    },
    { scope: heroRef },
  )

  return (
    <>
      {/* Hero fiel a la portada original con el sistema visual del portafolio */}
      <section ref={heroRef} className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_70%_at_70%_0%,black,transparent_78%)]"
        >
          <FlickeringGrid />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[460px] w-[min(900px,140vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(37_99_235/0.12),rgb(4_120_87/0.06)_55%,transparent)] blur-2xl"
        />

        <div className="relative mx-auto max-w-6xl 2xl:max-w-7xl px-5 pt-16 pb-14 sm:px-8 sm:pt-24 sm:pb-20">
          <span
            data-home-hero
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 py-1 pr-3.5 pl-2 font-mono text-xs text-zinc-300"
          >
            <span className="flex size-4 items-center justify-center">
              <span className="size-1.5 rounded-full bg-accent" />
            </span>
            DACSIF-UAQ · Facultad de Química
          </span>

          <h1
            data-home-hero
            className="text-gradient mt-6 max-w-4xl pb-1 text-4xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-[4rem] lg:leading-[1.06]"
          >
            Grupo de Diseño Asistido por Computadora y Síntesis de Fármacos
          </h1>

          <div data-home-hero className="spectrum-line mt-8 max-w-xs" aria-hidden="true" />
        </div>
      </section>

      <div ref={bodyRef} className="mx-auto max-w-6xl 2xl:max-w-7xl px-5 py-14 sm:px-8 md:py-20">
        {/* Sección de bienvenida + bloque institucional (idéntico en contenido a /main) */}
        <section data-reveal className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <p className="eyebrow">
              <span className="text-accent">~/</span>bienvenida
            </p>
            <h2 className="text-gradient mt-3 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
              ¡Bienvenidos a la página del Laboratorio de Diseño Asistido por Computadora y Síntesis de Fármacos!
            </h2>
            <p className="mt-5 text-base leading-relaxed text-pretty text-zinc-300 sm:text-lg">
              En este website encontrarás material electrónico para las clases y talleres en congresos impartidas por el{' '}
              <strong className="font-semibold text-zinc-100">Dr. Antonio Romo-Mancillas</strong>. También encontrarás
              un poco de información sobre las actividades de investigación que se realizan en nuestro grupo de
              investigación.
            </p>
          </div>

          <aside className="hud rounded-2xl border border-line bg-surface/90 p-5 sm:p-6 lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-line bg-fg/[0.03]">
                <Building2 className="size-5 text-accent" aria-hidden="true" />
              </span>
              <span className="font-mono text-[11px] text-zinc-500">Adscripción institucional</span>
            </div>
            <p className="mt-4 font-display text-lg font-semibold leading-snug text-zinc-100">
              Laboratorio de Diseño Asistido por Computadora y Síntesis de Fármacos
            </p>
            <p className="mt-1.5 text-sm font-medium text-zinc-300">Facultad de Química</p>
            <p className="text-sm text-zinc-400">Universidad Autónoma de Querétaro</p>
          </aside>
        </section>

        {/* Elige el contenido que quieres consultar */}
        <section data-reveal className="mt-14">
          <h3 className="text-xl font-semibold text-zinc-100 sm:text-2xl">
            Elige el contenido que quieres consultar:
          </h3>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {CONTENT_CARDS.map(({ icon: Icon, title, eyebrow, to }) => (
              <li key={to}>
                <MagicCard
                  as={Link}
                  to={to}
                  className="hud group flex h-full flex-col rounded-2xl border border-line bg-surface/90 p-6 transition-ui hover:border-accent/40"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-11 items-center justify-center rounded-xl border border-line bg-fg/[0.03]">
                      <Icon className="size-5 text-accent" aria-hidden="true" />
                    </span>
                    <ArrowUpRight className="size-4 text-zinc-500 transition-transform duration-200 ease-[var(--ease-out)] group-hover:text-accent can-hover:group-hover:translate-x-0.5 can-hover:group-hover:-translate-y-0.5" />
                  </div>
                  <p className="mt-5 font-mono text-[11px] text-zinc-500">{eyebrow}</p>
                  <p className="mt-1.5 font-display text-lg font-semibold leading-snug text-zinc-100 group-hover:text-accent transition-ui">
                    {title}
                  </p>
                </MagicCard>
              </li>
            ))}
          </ul>
        </section>

        {/* Franja de humor en el diseño de fármacos */}
        <section data-reveal className="mt-12 border-y border-line py-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-amber-700">
                <Smile className="size-4" aria-hidden="true" />
              </span>
              <p className="text-sm leading-relaxed text-zinc-300">
                ¿Te quieres reír un poco?... Humor en el diseño de fármacos (en inglés):{' '}
                <a
                  href={CONTACT_INFO.humorUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-accent underline underline-offset-4 hover:opacity-80"
                >
                  The devil&apos;s drug development dictionaries
                </a>
              </p>
            </div>
            <a
              href={CONTACT_INFO.humorUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line bg-surface px-3.5 py-2 text-xs font-medium text-zinc-200 transition-ui hover:border-accent/40 hover:text-accent"
            >
              Abrir enlace
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </section>

        {/* Banda de contacto */}
        <section data-reveal className="mt-12">
          <MagicCard className="hud flex flex-col items-start justify-between gap-5 rounded-2xl border border-accent/25 bg-accent/[0.06] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-mono text-xs text-accent">~/contacto</p>
              <h2 className="mt-1.5 text-2xl font-semibold text-zinc-100 sm:text-3xl">
                ¿Dudas? ¿Comentarios?
              </h2>
              <p className="mt-1 text-sm text-zinc-300">
                Consulta los datos de contacto, correo electrónico y ubicación del laboratorio en la Facultad de Química.
              </p>
            </div>
            <Link
              to="/contacto"
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-zinc-100 px-5 text-sm font-medium text-zinc-900 transition-ui hover:bg-zinc-200"
            >
              <Mail className="size-4" aria-hidden="true" />
              Ponte en contacto
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </MagicCard>
        </section>
      </div>
    </>
  )
}
