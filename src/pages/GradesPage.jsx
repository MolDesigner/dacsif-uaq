import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ExternalLink, FileSpreadsheet } from 'lucide-react'
import { ACTIVE_COURSES } from '../data/courses.js'
import { useReveal } from '../lib/motion.js'
import PageHero from '../components/PageHero.jsx'

const COURSE_PATHS = {
  qo3: '/asignaturas/quimica-organica-3',
  pharmchem: '/asignaturas/quimica-farmaceutica',
}

const COURSE_HERO_IMAGES = {
  qo3: '/images/heroes/quimica-organica.webp',
  pharmchem: '/images/heroes/quimica-farmaceutica.webp',
}

export default function GradesPage({ courseId }) {
  const bodyRef = useRef(null)
  useReveal(bodyRef)

  const course = ACTIVE_COURSES.find((c) => c.id === courseId) || ACTIVE_COURSES[0]
  const grades = course.grades
  const backPath = COURSE_PATHS[course.id] || '/asignaturas'
  const heroImage = COURSE_HERO_IMAGES[course.id] || '/images/heroes/asignaturas.webp'

  if (!grades) return null

  return (
    <>
      <PageHero
        compact
        eyebrow={`asignaturas/${course.code.toLowerCase()}/calificaciones`}
        title={`Calificaciones 2026-II · ${course.name}`}
        subtitle="Consulta en línea de promedios y consideraciones finales del semestre."
        image={heroImage}
        breadcrumbs={[
          { label: 'Asignaturas', to: '/asignaturas' },
          { label: course.name, to: backPath },
          { label: 'Calificaciones 2026-II' },
        ]}
      />

      <div ref={bodyRef} className="mx-auto max-w-6xl 2xl:max-w-7xl px-5 py-12 sm:px-8 md:py-16">
        <div data-reveal className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-zinc-300">
            En la siguiente hoja de cálculo están las calificaciones del semestre:
          </p>
          <a
            href={grades.sheetOpenUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-line bg-surface px-3.5 text-xs font-medium text-zinc-100 transition-ui hover:border-accent/40 hover:text-accent"
          >
            <FileSpreadsheet className="size-4 text-accent-3" />
            Abrir en Google Sheets
            <ExternalLink className="size-3.5" />
          </a>
        </div>

        <div data-reveal className="hud viewport overflow-hidden border border-line p-1.5">
          <iframe
            src={grades.sheetEmbedUrl}
            title={grades.title}
            className="h-[460px] w-full rounded-md bg-white"
            loading="lazy"
          />
        </div>

        <section data-reveal className="hud mt-8 rounded-2xl border border-line bg-surface/90 p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-zinc-100">Consideraciones:</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
            {grades.considerations.map((note) => (
              <li key={note} className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-8">
          <Link
            to={backPath}
            className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 transition-ui hover:text-accent"
          >
            <ArrowLeft className="size-3.5" />
            Volver a {course.name}
          </Link>
        </div>
      </div>
    </>
  )
}
