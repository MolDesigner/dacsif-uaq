import { useEffect, useRef, useState } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  BookOpen,
  CalendarClock,
  ClipboardList,
  ExternalLink,
  FileSpreadsheet,
  FlaskConical,
  KeyRound,
  Mail,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react'
import { ACTIVE_COURSES, OTHER_COURSES, UAQ_EMAIL_PORTAL } from '../data/courses.js'
import useExitClose from '../hooks/useExitClose.js'
import { useReveal } from '../lib/motion.js'
import MagicCard from './magic/MagicCard.jsx'

function GradesModal({ grades, onClose }) {
  const [closing, requestClose] = useExitClose(onClose)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && requestClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [requestClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="grades-modal-title"
      data-closing={closing || undefined}
      onClick={requestClose}
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-panel hud flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-line bg-surface"
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
          <div>
            <p className="font-mono text-[11px] text-accent">~/calificaciones/2026-2</p>
            <h3 id="grades-modal-title" className="mt-0.5 text-xl font-semibold text-zinc-100">
              {grades.title}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={grades.sheetOpenUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-xs font-medium text-zinc-200 transition-ui hover:border-accent/40 hover:text-zinc-100 sm:inline-flex"
            >
              Abrir en Google Sheets
              <ExternalLink className="size-3.5" />
            </a>
            <button type="button" onClick={requestClose} aria-label="Cerrar calificaciones" className="tool-btn">
              <X className="size-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-5 sm:p-6">
          <div className="viewport overflow-hidden border border-line">
            <iframe
              src={grades.sheetEmbedUrl}
              title={grades.title}
              className="h-[380px] w-full bg-white"
              loading="lazy"
            />
          </div>

          <div className="mt-6 rounded-xl border border-line bg-ink/60 p-4 sm:p-5">
            <h4 className="font-mono text-xs font-medium tracking-wide text-zinc-200 uppercase">Consideraciones</h4>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-300">
              {grades.considerations.map((note) => (
                <li key={note} className="flex gap-2.5">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Asignaturas() {
  const revealRef = useRef(null)
  useReveal(revealRef)

  const [selectedId, setSelectedId] = useState(ACTIVE_COURSES[0].id)
  const [gradesModal, setGradesModal] = useState(null)

  const course = ACTIVE_COURSES.find((item) => item.id === selectedId) || ACTIVE_COURSES[0]

  return (
    <section ref={revealRef} id="asignaturas" className="border-t border-line bg-surface/40">
      <div className="mx-auto max-w-6xl 2xl:max-w-7xl scroll-mt-20 px-5 py-16 sm:px-8 md:py-20">
        <header data-reveal className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow">
              <span className="text-accent">~/</span>asignaturas
            </p>
            <h2 className="text-gradient mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-[2.5rem] sm:leading-[1.1]">
              Material de las asignaturas impartidas
            </h2>
            <p className="mt-3 max-w-2xl text-pretty">
              Portal centralizado para estudiantes de la Facultad de Química y Posgrado de la UAQ. Selecciona tu materia
              para acceder a Google Classroom, cuestionarios de registro, calificaciones y material complementario.
            </p>
          </div>

          <a
            href={UAQ_EMAIL_PORTAL}
            target="_blank"
            rel="noreferrer"
            className="hud inline-flex items-center gap-3 self-start rounded-xl border border-line bg-surface px-4 py-3 text-left transition-ui hover:border-accent/40 lg:self-end"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-accent/10 text-accent">
              <Mail className="size-4" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold text-zinc-100">Requisito: @alumnos.uaq.mx</span>
              <span className="block text-[11px] text-zinc-500">¿Sin correo o contraseña? Solicítalo aquí →</span>
            </span>
          </a>
        </header>

        {/* Selector de asignaturas activas */}
        <div
          data-reveal
          role="tablist"
          aria-label="Asignaturas activas"
          className="grid gap-3 sm:grid-cols-3"
        >
          {ACTIVE_COURSES.map((item) => {
            const active = item.id === course.id
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(item.id)}
                className={`group flex flex-col items-start rounded-2xl border p-4 text-left transition-ui sm:p-5 ${
                  active
                    ? 'hud border-accent/50 bg-surface ring-2 ring-accent/15'
                    : 'border-line bg-ink/50 hover:border-fg/20 hover:bg-surface/80'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${
                      active ? 'border-accent/30 bg-accent/10 text-accent' : 'border-line text-zinc-500'
                    }`}
                  >
                    {item.code}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500">{item.group}</span>
                </div>
                <span className="mt-3 font-display text-xl font-semibold text-zinc-100">{item.name}</span>
                <span className="mt-1 inline-flex items-center gap-1.5 text-xs text-zinc-400">
                  <CalendarClock className="size-3.5 shrink-0 text-zinc-500" aria-hidden="true" />
                  {item.schedule}
                </span>
              </button>
            )
          })}
        </div>

        {/* Panel detallado de la asignatura seleccionada */}
        <div key={course.id} className="grid-enter hud mt-6 rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Columna principal: info, accesos rápidos y avisos */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-line bg-fg/[0.03] px-3 py-0.5 font-mono text-xs text-zinc-300">
                  {course.level}
                </span>
                <span className="rounded-full border border-line bg-fg/[0.03] px-3 py-0.5 font-mono text-xs text-zinc-400">
                  {course.group} · {course.schedule}
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-semibold text-zinc-100 sm:text-3xl">{course.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-pretty text-zinc-300 sm:text-base">{course.welcome}</p>

              {/* Acciones primarias del curso */}
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={course.classroomUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-zinc-100 px-4 text-sm font-medium text-zinc-900 transition-ui hover:bg-zinc-200"
                >
                  <BookOpen className="size-4" aria-hidden="true" />
                  Entrar a Google Classroom
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href={course.formUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-fg/[0.03] px-4 text-sm font-medium text-zinc-100 transition-ui hover:border-accent/40 hover:bg-accent/[0.06]"
                >
                  <ClipboardList className="size-4 text-accent" aria-hidden="true" />
                  Registro de datos (Forms)
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                {course.grades && (
                  <button
                    type="button"
                    onClick={() => setGradesModal(course.grades)}
                    className="inline-flex h-11 items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 text-sm font-medium text-emerald-700 transition-ui hover:border-emerald-500/50 hover:bg-emerald-500/15"
                  >
                    <FileSpreadsheet className="size-4" aria-hidden="true" />
                    Calificaciones 2026-2
                  </button>
                )}
              </div>

              <p className="mt-3 inline-flex items-center gap-2 font-mono text-xs text-zinc-500">
                <KeyRound className="size-3.5 text-accent" aria-hidden="true" />
                Código de clase Classroom: <strong className="text-zinc-200">{course.classroomCode}</strong>
              </p>

              {/* Avisos importantes */}
              <div className="mt-7 space-y-3">
                <p className="font-mono text-xs font-medium tracking-wide text-zinc-400 uppercase">
                  Avisos importantes
                </p>
                {course.notices.map((notice) => (
                  <div
                    key={`${notice.date}-${notice.type}`}
                    className="flex gap-3 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4"
                  >
                    <AlertCircle className="mt-0.5 size-4 shrink-0 text-amber-700" aria-hidden="true" />
                    <div className="text-sm leading-relaxed text-zinc-200">
                      <span className="mr-2 rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[11px] font-medium text-amber-800">
                        {notice.date}
                      </span>
                      <span>{notice.text}</span>
                      {notice.type === 'calificaciones' && course.grades && (
                        <button
                          type="button"
                          onClick={() => setGradesModal(course.grades)}
                          className="ml-2 inline-flex items-center gap-1 font-medium text-accent underline underline-offset-4 hover:opacity-80"
                        >
                          Consultar tabla aquí
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Columna lateral: herramientas propias + recursos complementarios */}
            <div className="space-y-6 lg:col-span-5">
              {course.tools.length > 0 && (
                <div className="rounded-xl border border-accent/25 bg-accent/[0.04] p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="flex items-center gap-2 font-display text-lg font-semibold text-zinc-100">
                      <Wrench className="size-4 text-accent" aria-hidden="true" />
                      Herramientas del curso
                    </h4>
                    <Sparkles className="size-4 text-accent" aria-hidden="true" />
                  </div>
                  <img
                    src="/images/herramientas-curso.png"
                    alt="Herramientas computacionales de Diseño de Fármacos"
                    loading="lazy"
                    className="mt-3 aspect-video w-full rounded-lg border border-line object-cover"
                  />
                  <ul className="mt-4 space-y-2.5">
                    {course.tools.map((tool) => (
                      <li key={tool.name}>
                        <a
                          href={tool.url}
                          target="_blank"
                          rel="noreferrer"
                          className="group block rounded-lg border border-line bg-surface p-3 transition-ui hover:border-accent/40"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-zinc-100 group-hover:text-accent">
                              {tool.name}
                            </span>
                            <span className="rounded bg-accent/10 px-2 py-0.5 font-mono text-[10px] text-accent">
                              {tool.badge}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-snug text-zinc-400">{tool.description}</p>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-xl border border-line bg-ink/50 p-5">
                <h4 className="flex items-center gap-2 font-display text-lg font-semibold text-zinc-100">
                  <FlaskConical className="size-4 text-accent-3" aria-hidden="true" />
                  Material complementario ({course.resources.length})
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {course.resources.map((res) => (
                    <li key={res.name} className="rounded-lg border border-line bg-surface/80 p-3 transition-ui hover:border-accent/35">
                      <div className="flex items-start justify-between gap-2">
                        <a
                          href={res.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-100 hover:text-accent"
                        >
                          {res.name}
                          <ExternalLink className="size-3.5 shrink-0 text-zinc-500" aria-hidden="true" />
                        </a>
                        <span className="shrink-0 rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
                          {res.tag}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400">{res.description}</p>
                      {res.secondaryUrl && (
                        <a
                          href={res.secondaryUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1.5 inline-flex items-center gap-1 font-mono text-[11px] text-accent hover:underline"
                        >
                          Descargar AutoDockTools / MGLTools
                          <ExternalLink className="size-3" />
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Catálogo completo de asignaturas impartidas */}
        <div data-reveal className="mt-8 grid gap-4 md:grid-cols-2">
          {[OTHER_COURSES.undergraduate, OTHER_COURSES.graduate].map((group) => (
            <MagicCard
              key={group.title}
              className="rounded-2xl border border-line bg-surface/75 p-5 sm:p-6"
            >
              <h3 className="text-lg font-semibold text-zinc-100">{group.title}</h3>
              <ul className="mt-4 divide-y divide-line/70">
                {group.items.map((item) => (
                  <li key={item.name} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                    <span className="text-zinc-200">{item.name}</span>
                    {item.active ? (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedId(item.id)
                          document.getElementById('asignaturas')?.scrollIntoView({ behavior: 'smooth' })
                        }}
                        className="shrink-0 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent transition-ui hover:bg-accent/20"
                      >
                        Portal activo
                      </button>
                    ) : (
                      <a
                        href="#contacto"
                        className="shrink-0 font-mono text-[11px] text-zinc-500 transition-ui hover:text-accent"
                      >
                        Solicitar material →
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </MagicCard>
          ))}
        </div>
      </div>

      {gradesModal && <GradesModal grades={gradesModal} onClose={() => setGradesModal(null)} />}
    </section>
  )
}
