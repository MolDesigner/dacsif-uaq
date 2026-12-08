import { useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CalendarClock,
  ClipboardList,
  ExternalLink,
  FileSpreadsheet,
  FlaskConical,
  KeyRound,
  Wrench,
} from 'lucide-react'
import { ACTIVE_COURSES } from '../data/courses.js'
import { useReveal } from '../lib/motion.js'
import PageHero from '../components/PageHero.jsx'
import MagicCard from '../components/magic/MagicCard.jsx'

const GRADES_ROUTE = {
  qo3: '/asignaturas/quimica-organica-3/calificaciones',
  pharmchem: '/asignaturas/quimica-farmaceutica/calificaciones',
}

const COURSE_HERO_IMAGES = {
  qo3: '/images/heroes/quimica-organica.webp',
  pharmchem: '/images/heroes/quimica-farmaceutica.webp',
  drugdesign: '/images/heroes/diseno-farmacos.webp',
}

export default function CourseDetailPage({ courseId }) {
  const bodyRef = useRef(null)
  useReveal(bodyRef)

  const course = ACTIVE_COURSES.find((c) => c.id === courseId) || ACTIVE_COURSES[0]
  const gradesPath = GRADES_ROUTE[course.id] || null
  const heroImage = COURSE_HERO_IMAGES[course.id] || '/images/heroes/asignaturas.webp'

  return (
    <>
      <PageHero
        compact
        eyebrow={`asignaturas/${course.code.toLowerCase()}`}
        title={course.name}
        subtitle={`${course.group} · ${course.schedule} · ${course.level}`}
        image={heroImage}
        breadcrumbs={[
          { label: 'Asignaturas', to: '/asignaturas' },
          { label: course.name },
        ]}
      />

      <div ref={bodyRef} className="mx-auto max-w-6xl 2xl:max-w-7xl px-5 py-12 sm:px-8 md:py-16">
        {/* Bloque 1: Bienvenida + Acceso Google Classroom (2 columnas fieles al original) */}
        <section data-reveal className="grid gap-6 lg:grid-cols-12">
          <div className="hud rounded-2xl border border-line bg-surface/90 p-6 sm:p-7 lg:col-span-8">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-fg/[0.03] px-3 py-1 font-mono text-xs text-zinc-300">
              <CalendarClock className="size-3.5 text-accent" aria-hidden="true" />
              {course.group}, {course.schedule}
            </p>
            <h2 className="mt-4 text-2xl font-semibold text-zinc-100">¡Bienvenidos al curso de {course.name}!</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">{course.welcome}</p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Esta página se actualizará conforme se avance en el curso, por lo que es recomendable que la revises
              frecuentemente.
            </p>
            <p className="mt-3 text-sm font-medium text-zinc-200">
              Para todas las actividades, es necesario entrar con el correo{' '}
              <code className="rounded bg-ink px-1.5 py-0.5 font-mono text-xs text-accent">alumnos.uaq.mx</code>.
            </p>
          </div>

          <MagicCard className="hud flex flex-col justify-between rounded-2xl border border-accent/30 bg-accent/[0.05] p-6 lg:col-span-4">
            <div>
              <span className="flex size-11 items-center justify-center rounded-xl border border-accent/30 bg-surface text-accent">
                <BookOpen className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-xl font-semibold text-zinc-100">Google Classroom</h3>
              <p className="mt-1.5 text-sm text-zinc-300">
                Haz clic para ingresar directamente a las actividades y avisos del curso.
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs text-zinc-300">
                <KeyRound className="size-3.5 text-accent" aria-hidden="true" />
                Código: <strong className="text-zinc-100">{course.classroomCode}</strong>
              </p>
            </div>
            <a
              href={course.classroomUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-zinc-100 px-4 text-sm font-medium text-zinc-900 transition-ui hover:bg-zinc-200"
            >
              Entrar a Google Classroom
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </MagicCard>
        </section>

        {/* Bloque 2: ¡Avisos importantes! + Formato de registro (Google Forms) */}
        <section data-reveal className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="hud rounded-2xl border border-amber-500/25 bg-surface/90 p-6 sm:p-7 lg:col-span-8">
            <h2 className="flex items-center gap-2 text-2xl font-semibold text-zinc-100">
              <AlertCircle className="size-5 text-amber-700" aria-hidden="true" />
              ¡Avisos importantes!
            </h2>

            <div className="mt-5 space-y-4">
              {course.notices.map((notice) => (
                <div
                  key={`${notice.date}-${notice.type}`}
                  className="rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-4"
                >
                  <span className="inline-block rounded bg-amber-500/15 px-2 py-0.5 font-mono text-xs font-medium text-amber-800">
                    {notice.date}
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-200">{notice.text}</p>
                  {notice.type === 'calificaciones' && gradesPath && (
                    <Link
                      to={gradesPath}
                      className="mt-3 inline-flex h-10 items-center gap-2 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-4 text-xs font-semibold text-emerald-700 transition-ui hover:bg-emerald-500/20"
                    >
                      <FileSpreadsheet className="size-4" aria-hidden="true" />
                      Calificaciones Finales 2026-2
                      <ArrowUpRight className="size-3.5" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>

          <MagicCard className="hud flex flex-col justify-between rounded-2xl border border-line bg-surface/90 p-6 lg:col-span-4">
            <div>
              <span className="flex size-11 items-center justify-center rounded-xl border border-line bg-fg/[0.03] text-violet-700">
                <ClipboardList className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-xl font-semibold text-zinc-100">Google Forms · Registro</h3>
              <p className="mt-1.5 text-sm text-zinc-300">Formato de registro de datos generales para la clase.</p>
              <p className="mt-2 text-xs text-zinc-500">
                Obligatorio antes de la clase inaugural (inscritos y formato de Altas). Usa tu correo @alumnos.uaq.mx.
              </p>
            </div>
            <a
              href={course.formUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-line bg-fg/[0.03] px-4 text-sm font-medium text-zinc-100 transition-ui hover:border-accent/40 hover:bg-accent/[0.08]"
            >
              Contestar cuestionario
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </MagicCard>
        </section>

        {/* Bloque 3 (Diseño de Fármacos): Herramientas del curso */}
        {course.tools.length > 0 && (
          <section data-reveal className="mt-10">
            <div className="hud rounded-2xl border border-line bg-surface/90 p-6 sm:p-8">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="eyebrow">
                    <span className="text-accent">~/</span>herramientas-del-curso
                  </p>
                  <h2 className="mt-2 flex items-center gap-2 text-2xl font-semibold text-zinc-100 sm:text-3xl">
                    <Wrench className="size-5 text-accent" aria-hidden="true" />
                    Herramientas del curso
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {course.tools.map((tool) => (
                      <li key={tool.name}>
                        <a
                          href={tool.url}
                          target="_blank"
                          rel="noreferrer"
                          className="group block rounded-xl border border-line bg-ink/50 p-4 transition-ui hover:border-accent/40"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-display text-lg font-semibold text-zinc-100 group-hover:text-accent">
                              {tool.name}
                              <ExternalLink className="size-3.5" />
                            </span>
                            <span className="rounded-md bg-accent/10 px-2 py-0.5 font-mono text-[11px] text-accent">
                              {tool.badge}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-zinc-400">{tool.description}</p>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5">
                  <div className="hud overflow-hidden rounded-xl border border-line bg-white p-2">
                    <img
                      src="/images/herramientas-curso.png"
                      alt="Herramientas computacionales para el curso de Diseño de Fármacos"
                      width={712}
                      height={400}
                      loading="lazy"
                      className="w-full rounded-lg object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Bloque 4: Enlaces a material complementario */}
        <section data-reveal className="mt-10">
          <div className="mb-5 flex items-center gap-2">
            <FlaskConical className="size-5 text-accent-3" aria-hidden="true" />
            <h2 className="text-2xl font-semibold text-zinc-100">Enlaces a material complementario</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {course.resources.map((res) => (
              <MagicCard
                key={res.name}
                className="hud flex flex-col justify-between rounded-2xl border border-line bg-surface/90 p-5 transition-ui hover:border-accent/40"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-display text-lg font-semibold text-zinc-100 hover:text-accent"
                    >
                      {res.name}
                      <ExternalLink className="size-3.5 shrink-0 text-zinc-500" />
                    </a>
                    <span className="shrink-0 rounded-md border border-line px-2 py-0.5 font-mono text-[10px] text-zinc-500">
                      {res.tag}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{res.description}</p>
                </div>

                <div className="mt-4 flex flex-wrap gap-3 pt-2">
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline"
                  >
                    Abrir recurso
                    <ArrowUpRight className="size-3.5" />
                  </a>
                  {res.secondaryUrl && (
                    <a
                      href={res.secondaryUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-zinc-400 hover:text-accent hover:underline"
                    >
                      AutoDockTools / MGLTools
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  )}
                </div>
              </MagicCard>
            ))}
          </div>
        </section>

        <div className="mt-10 border-t border-line pt-6">
          <Link
            to="/asignaturas"
            className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 transition-ui hover:text-accent"
          >
            <ArrowLeft className="size-3.5" />
            Volver a todas las asignaturas
          </Link>
        </div>
      </div>
    </>
  )
}
