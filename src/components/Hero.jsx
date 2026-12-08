import { lazy, Suspense, useRef } from 'react'
import { ArrowDownRight, ArrowUpRight, Atom, BookOpen, FlaskConical, GraduationCap, Microscope } from 'lucide-react'
import { DUR, EASE, MEDIA, STAGGER, gsap, useGSAP } from '../lib/motion.js'
import FlickeringGrid from './magic/FlickeringGrid.jsx'
import MagicCard from './magic/MagicCard.jsx'

const ProteinViewer = lazy(() => import('./ProteinViewer.jsx'))

const QUICK_ACCESS = [
  {
    icon: BookOpen,
    title: 'Asignaturas FQ-UAQ y Posgrado',
    detail: 'Acceso a Google Classroom, registros, calificaciones y herramientas de clase.',
    href: '#asignaturas',
  },
  {
    icon: GraduationCap,
    title: 'Cursos y talleres en congresos',
    detail: 'DFAC, diseño basado en estructura, quimioinformática y dinámica molecular.',
    href: '#cursos-talleres',
  },
  {
    icon: Microscope,
    title: 'Investigación y publicaciones',
    detail: 'Líneas activas, divulgación científica y 29 artículos arbitrados (2015–2026).',
    href: '#investigacion',
  },
]

export default function Hero() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MEDIA.motion, () => {
        const tl = gsap.timeline({ defaults: { ease: EASE.out, duration: DUR.enter } })
        tl.fromTo('[data-hero="text"]', { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: STAGGER.base })
          .fromTo('[data-hero="viewer"]', { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: DUR.reveal }, 0.14)
          .fromTo('[data-hero="card"]', { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: STAGGER.tight }, '-=0.3')
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_70%_0%,black,transparent_75%)]"
      >
        <FlickeringGrid />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[min(920px,140vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(37_99_235/0.11),rgb(4_120_87/0.06)_55%,transparent)] blur-2xl"
      />

      <div className="relative mx-auto max-w-6xl 2xl:max-w-7xl px-5 pt-14 pb-12 sm:px-8 sm:pt-20 md:pb-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
            <span
              data-hero="text"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 py-1 pr-3.5 pl-2 font-mono text-xs text-zinc-300"
            >
              <span className="flex size-4 items-center justify-center">
                <span className="size-1.5 rounded-full bg-accent" />
              </span>
              Facultad de Química · Universidad Autónoma de Querétaro
            </span>

            <h1
              data-hero="text"
              className="text-gradient mt-6 pb-1 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              Diseño Asistido por Computadora y Síntesis de Fármacos
            </h1>

            <p data-hero="text" className="mt-3 font-mono text-xs text-zinc-500 sm:text-sm">
              Laboratorio DACSIF-UAQ · Responsable: Dr. Antonio Romo-Mancillas
            </p>

            <p data-hero="text" className="mt-5 max-w-2xl text-base leading-relaxed text-pretty sm:text-lg">
              ¡Bienvenidos al portal del laboratorio! Aquí encontrarás material electrónico para las asignaturas y
              talleres en congresos impartidos por el <strong className="font-semibold text-zinc-100">Dr. Antonio Romo-Mancillas</strong>, así como información
              sobre nuestras líneas de investigación, herramientas computacionales y publicaciones científicas.
            </p>

            <div data-hero="text" className="mt-8 flex flex-wrap gap-3">
              <a
                href="#asignaturas"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-zinc-100 px-5 text-sm font-medium text-zinc-900 transition-ui hover:bg-zinc-200"
              >
                <BookOpen className="size-4" aria-hidden="true" />
                Ir a asignaturas
                <ArrowDownRight className="size-4 transition-transform duration-200 ease-[var(--ease-out)] can-hover:group-hover:translate-x-0.5 can-hover:group-hover:translate-y-0.5" />
              </a>
              <a
                href="#publicaciones"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-line bg-surface/80 px-5 text-sm font-medium text-zinc-100 transition-ui hover:border-accent/40 hover:bg-accent/[0.06]"
              >
                <FlaskConical className="size-4 text-accent" aria-hidden="true" />
                29 publicaciones
              </a>
              <a
                href="#contacto"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-line bg-fg/[0.02] px-4 text-sm font-medium text-zinc-300 transition-ui hover:border-fg/20 hover:text-zinc-100"
              >
                Contacto
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure data-hero="viewer" className="w-full">
            <div className="hud rounded-2xl border border-line bg-surface/80 p-2.5">
              <Suspense
                fallback={
                  <div className="viewport flex aspect-[4/3] items-center justify-center font-mono text-xs text-zinc-500">
                    Inicializando visor molecular 3D…
                  </div>
                }
              >
                <ProteinViewer
                  src="/models/8iz7.pdb"
                  ligand="ADP"
                  caption="Modelo 3D interactivo de MRP4/ABCC4 (PDB 8IZ7), diana estudiada en DACSIF-UAQ"
                />
              </Suspense>
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-surface/80 px-3.5 py-2">
              <span className="inline-flex items-center gap-2 text-xs text-zinc-300">
                <Atom className="size-3.5 shrink-0 text-accent-3" aria-hidden="true" />
                Visor 3D interactivo · <strong className="font-medium text-zinc-100">MRP4 / ABCC4</strong>
              </span>
              <span className="font-mono text-[11px] text-zinc-500">PDB 8IZ7 · Molecules (2021)</span>
            </figcaption>
          </figure>
        </div>

        <ul className="mt-14 grid gap-3 sm:grid-cols-3">
          {QUICK_ACCESS.map(({ icon: Icon, title, detail, href }) => (
            <li key={title} data-hero="card">
              <MagicCard
                as="a"
                href={href}
                className="group flex h-full items-start gap-4 rounded-2xl border border-line bg-surface/85 p-5 transition-ui hover:border-accent/35"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-line bg-fg/[0.03]">
                  <Icon className="size-5 text-accent" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center justify-between gap-2 text-sm font-semibold text-zinc-100">
                    <span>{title}</span>
                    <ArrowUpRight className="size-4 shrink-0 text-zinc-500 transition-transform duration-200 ease-[var(--ease-out)] group-hover:text-accent can-hover:group-hover:translate-x-0.5 can-hover:group-hover:-translate-y-0.5" />
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">{detail}</p>
                </div>
              </MagicCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
