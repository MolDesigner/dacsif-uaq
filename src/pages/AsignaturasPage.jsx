import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, BookOpen, GraduationCap, Mail } from 'lucide-react'
import { UAQ_EMAIL_PORTAL } from '../data/courses.js'
import { useReveal } from '../lib/motion.js'
import PageHero from '../components/PageHero.jsx'
import MagicCard from '../components/magic/MagicCard.jsx'

const FQ_COURSES = [
  { name: 'Química Orgánica I', to: null },
  { name: 'Química Orgánica II', to: null },
  { name: 'Química Orgánica III', to: '/asignaturas/quimica-organica-3', schedule: 'Grupo 01 · Mar y Jue 13:30–15:00 h' },
  { name: 'Espectroscopia', to: null },
  { name: 'Química Farmacéutica', to: '/asignaturas/quimica-farmaceutica', schedule: 'Grupo 01 · Lun y Mié 13:30–15:00 h' },
  { name: 'Diseño de Fármacos', to: '/asignaturas/diseno-de-farmacos', schedule: 'Grupo 02 · Mar y Jue 18:30–20:00 h' },
]

const POSGRADO_COURSES = [
  'Tópico selecto: Diseño de Fármacos',
  'Tópico selecto: Síntesis de Fármacos',
  'Tópico selecto: Modelado molecular de proteínas',
  'Seminario de Redacción de artículos',
]

export default function AsignaturasPage() {
  const bodyRef = useRef(null)
  useReveal(bodyRef)

  return (
    <>
      <PageHero
        eyebrow="asignaturas"
        title="Asignaturas"
        subtitle="Material electrónico de las clases impartidas en la Facultad de Química y el Posgrado en Ciencias Químico Biológicas, UAQ."
        image="/images/heroes/asignaturas.webp"
        breadcrumbs={[{ label: 'Asignaturas' }]}
      />

      <div ref={bodyRef} className="mx-auto max-w-6xl 2xl:max-w-7xl px-5 py-12 sm:px-8 md:py-16">
        <header data-reveal className="mb-8">
          <h2 className="text-gradient text-2xl font-semibold tracking-tight sm:text-3xl">
            Material de las asignaturas impartidas
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400 sm:text-base">
            En esta sección encontrarás el material electrónico de las clases impartidas. Elige el contenido que quieres
            explorar:
          </p>
        </header>

        {/* Dos columnas idénticas en estructura a /main/lectures */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Columna 1: Cursos impartidos en la FQ, UAQ */}
          <div data-reveal>
            <MagicCard className="hud h-full rounded-2xl border border-line bg-surface/90 p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl border border-line bg-fg/[0.03]">
                  <BookOpen className="size-5 text-accent" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-zinc-500">Licenciatura</p>
                  <h3 className="text-xl font-semibold text-zinc-100">Cursos impartidos en la FQ, UAQ</h3>
                </div>
              </div>

              <ul className="mt-5 divide-y divide-line/80">
                {FQ_COURSES.map((c) => (
                  <li key={c.name} className="py-3">
                    {c.to ? (
                      <Link
                        to={c.to}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-accent/25 bg-accent/[0.04] px-4 py-3 transition-ui hover:border-accent/50 hover:bg-accent/[0.09]"
                      >
                        <div>
                          <span className="font-display text-lg font-semibold text-zinc-100 group-hover:text-accent transition-ui">
                            {c.name}
                          </span>
                          <span className="mt-0.5 block font-mono text-[11px] text-zinc-500">{c.schedule}</span>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-accent/15 px-2.5 py-1 font-mono text-[11px] font-medium text-accent">
                          Entrar
                          <ArrowUpRight className="size-3.5" />
                        </span>
                      </Link>
                    ) : (
                      <div className="flex items-center justify-between gap-3 px-2">
                        <span className="text-sm font-medium text-zinc-300">{c.name}</span>
                        <span className="font-mono text-[11px] text-zinc-500">Bajo solicitud</span>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </MagicCard>
          </div>

          {/* Columna 2: Posgrado + Aviso Google Classroom */}
          <div data-reveal className="flex flex-col gap-6">
            <MagicCard className="hud rounded-2xl border border-line bg-surface/90 p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl border border-line bg-fg/[0.03]">
                  <GraduationCap className="size-5 text-accent-3" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-zinc-500">Posgrado</p>
                  <h3 className="text-xl font-semibold text-zinc-100">
                    Cursos impartidos en el Posgrado en Ciencias Químico Biológicas, UAQ
                  </h3>
                </div>
              </div>

              <ul className="mt-5 divide-y divide-line/80">
                {POSGRADO_COURSES.map((name) => (
                  <li key={name} className="flex items-center justify-between gap-3 py-3 text-sm text-zinc-200">
                    <span>{name}</span>
                    <span className="shrink-0 font-mono text-[11px] text-zinc-500">Posgrado</span>
                  </li>
                ))}
              </ul>
            </MagicCard>

            <div className="hud rounded-2xl border border-accent/25 bg-accent/[0.05] p-6">
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-surface text-accent">
                  <Mail className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-zinc-100">
                    Ahora las clases estarán en el ambiente virtual Google Classroom.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    Para poder ingresar a las clases, tienes que tener tu correo{' '}
                    <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-accent">
                      alumnos.uaq.mx
                    </code>
                    . Si aún no lo tienes o perdiste tu contraseña, solicítalo en el portal institucional:
                  </p>
                  <a
                    href={UAQ_EMAIL_PORTAL}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex h-10 items-center gap-2 rounded-lg bg-zinc-100 px-4 text-xs font-medium text-zinc-900 transition-ui hover:bg-zinc-200"
                  >
                    Solicitar correo alumnos.uaq.mx
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Aviso inferior de contacto */}
        <div data-reveal className="mt-10 rounded-xl border border-line bg-surface/70 px-5 py-4 text-sm text-zinc-300">
          En caso de requerir el material de otra asignatura, ponerse en{' '}
          <Link to="/contacto" className="font-medium text-accent underline underline-offset-4 hover:opacity-80">
            contacto
          </Link>
          …
        </div>
      </div>
    </>
  )
}
