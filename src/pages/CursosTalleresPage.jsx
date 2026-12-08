import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, GraduationCap, MapPin } from 'lucide-react'
import { useReveal } from '../lib/motion.js'
import PageHero from '../components/PageHero.jsx'
import MagicCard from '../components/magic/MagicCard.jsx'

const COURSES_LIST = [
  {
    event: 'L Congreso Mexicano de Química, octubre 2015.',
    date: 'Octubre 2015',
    course: 'Curso precongreso "Introducción al Diseño de Fármacos Asistido por Computadora (DFAC)"',
    institution: 'L Congreso Mexicano de Química',
  },
  {
    event:
      'Doctorado en Ciencias Biomédicas, Facultad de Medicina y Nutrición, Universidad Juárez del Estado de Durango, diciembre 2016.',
    date: 'Diciembre 2016',
    course: 'Curso "Uso de herramientas computacionales para el diseño de fármacos"',
    institution: 'Facultad de Medicina y Nutrición, UJED',
  },
  {
    event: 'Departamento de Farmacia, Facultad de Química UNAM, diciembre 2019.',
    date: 'Diciembre 2019',
    course: 'Curso "Diseño de Fármacos basado en la estructura de la diana biológica"',
    institution: 'Facultad de Química, UNAM',
  },
  {
    event:
      'VIII Simposio "Tendencias actuales en la búsqueda y desarrollo de fármacos", Facultad de Química, UAQ, junio 2022.',
    date: 'Junio 2022',
    course: 'Curso "Dinámica molecular de complejos proteína-ligando"',
    institution: 'Facultad de Química, UAQ',
  },
]

export default function CursosTalleresPage() {
  const bodyRef = useRef(null)
  useReveal(bodyRef)

  return (
    <>
      <PageHero
        eyebrow="cursos-talleres"
        title="Cursos-talleres"
        subtitle="Material disponible de los cursos y talleres impartidos."
        image="/images/heroes/cursos-talleres.webp"
        breadcrumbs={[{ label: 'Cursos-talleres' }]}
      />

      <div ref={bodyRef} className="mx-auto max-w-6xl 2xl:max-w-7xl px-5 py-12 sm:px-8 md:py-16">
        <header data-reveal className="mb-8">
          <h2 className="text-gradient text-2xl font-semibold tracking-tight sm:text-3xl">
            Material disponible de los cursos impartidos
          </h2>
        </header>

        <div className="grid gap-4 md:grid-cols-2">
          {COURSES_LIST.map((item) => (
            <div key={item.course} data-reveal>
              <MagicCard
                as="article"
                className="hud flex h-full flex-col rounded-2xl border border-line bg-surface/90 p-6 transition-ui hover:border-accent/35"
              >
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-line bg-fg/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-zinc-400">
                  <Calendar className="size-3 text-accent" aria-hidden="true" />
                  {item.date}
                </span>
                <h3 className="mt-4 text-xl font-semibold leading-snug text-zinc-100">{item.course}</h3>
                <p className="mt-2.5 flex items-start gap-2 text-sm leading-relaxed text-zinc-300">
                  <GraduationCap className="mt-0.5 size-4 shrink-0 text-accent-3" aria-hidden="true" />
                  <span>{item.event}</span>
                </p>
                <p className="mt-auto flex items-start gap-2 pt-4 font-mono text-xs text-zinc-500">
                  <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                  <span>{item.institution}</span>
                </p>
              </MagicCard>
            </div>
          ))}
        </div>

        <div data-reveal className="mt-10 rounded-xl border border-line bg-surface/70 px-5 py-4 text-sm text-zinc-300">
          En caso de requerir el material de cursos o talleres previamente impartidos, ponerse en{' '}
          <Link to="/contacto" className="font-medium text-accent underline underline-offset-4 hover:opacity-80">
            contacto
          </Link>
          …
        </div>
      </div>
    </>
  )
}
