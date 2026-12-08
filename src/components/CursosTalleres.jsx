import { useRef } from 'react'
import { ArrowUpRight, Calendar, GraduationCap, MapPin } from 'lucide-react'
import { WORKSHOPS } from '../data/courses.js'
import { useReveal } from '../lib/motion.js'
import MagicCard from './magic/MagicCard.jsx'

export default function CursosTalleres() {
  const revealRef = useRef(null)
  useReveal(revealRef)

  return (
    <section
      ref={revealRef}
      id="cursos-talleres"
      className="mx-auto max-w-6xl 2xl:max-w-7xl scroll-mt-20 px-5 py-16 sm:px-8 md:py-20"
    >
      <header data-reveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">
            <span className="text-accent">~/</span>cursos-talleres
          </p>
          <h2 className="text-gradient mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-[2.5rem] sm:leading-[1.1]">
            Cursos y talleres impartidos
          </h2>
          <p className="mt-3 max-w-2xl text-pretty">
            Formación especializada en diseño de fármacos asistido por computadora, modelado molecular y dinámica de
            complejos proteína-ligando impartida en congresos y posgrados nacionales.
          </p>
        </div>

        <a
          href="#contacto"
          className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-lg border border-line bg-surface px-4 text-sm font-medium text-zinc-100 transition-ui hover:border-accent/40 hover:bg-accent/[0.06] md:self-end"
        >
          Solicitar material de cursos
          <ArrowUpRight className="size-4 text-accent" aria-hidden="true" />
        </a>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {WORKSHOPS.map((w) => (
          <div key={w.course} data-reveal>
            <MagicCard
              as="article"
              className="hud flex h-full flex-col rounded-2xl border border-line bg-surface/85 p-6 transition-ui hover:border-fg/15"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-fg/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-zinc-400">
                  <Calendar className="size-3 text-accent" aria-hidden="true" />
                  {w.date}
                </span>
                <span className="rounded-md bg-accent/10 px-2 py-0.5 font-mono text-[11px] text-accent">
                  {w.topic}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-semibold leading-snug text-zinc-100">{w.course}</h3>
              <p className="mt-2 flex items-start gap-2 text-sm text-zinc-300">
                <GraduationCap className="mt-0.5 size-4 shrink-0 text-accent-3" aria-hidden="true" />
                <span>{w.event}</span>
              </p>
              <p className="mt-auto flex items-start gap-2 pt-4 font-mono text-xs text-zinc-500">
                <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                <span>{w.institution}</span>
              </p>
            </MagicCard>
          </div>
        ))}
      </div>
    </section>
  )
}
