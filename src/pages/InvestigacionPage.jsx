import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Activity,
  ArrowUpRight,
  BookOpenText,
  Brain,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Headphones,
  HeartPulse,
  Maximize2,
  Newspaper,
  Search,
  ShieldAlert,
  Tv,
  Video,
  X,
} from 'lucide-react'
import { LAB_GALLERY, PRESS_AND_RADIO, PUBLICATIONS, SYMPOSIA_STREAMS } from '../data/research.js'
import useExitClose from '../hooks/useExitClose.js'
import { useReveal } from '../lib/motion.js'
import PageHero from '../components/PageHero.jsx'
import MagicCard from '../components/magic/MagicCard.jsx'

/* Los 6 videos originales de /main/research reproducibles directamente en línea */
const RESEARCH_VIDEOS = [
  {
    id: 'presencia-universitaria',
    title: 'Entrevista en el programa «Presencia Universitaria»',
    platform: 'Google Drive',
    embedUrl: 'https://drive.google.com/file/d/1u2XSppS-FNPp1Yrx8K0gwulCLIKHvCNv/preview',
    externalUrl: 'https://drive.google.com/file/d/1u2XSppS-FNPp1Yrx8K0gwulCLIKHvCNv/view',
  },
  {
    id: 'merced-2021',
    title: 'Entrega del Premio de la Merced, 2021',
    platform: 'Google Drive',
    embedUrl: 'https://drive.google.com/file/d/196Fk6e5TfWChKPHcRkny0JeAP24gJeQe/preview',
    externalUrl: 'https://drive.google.com/file/d/196Fk6e5TfWChKPHcRkny0JeAP24gJeQe/view',
  },
  {
    id: 'simposio-vi',
    title: 'Participación en el VI Simposio «Tendencias en la búsqueda y desarrollo de fármacos» (noviembre 2020)',
    platform: 'Google Drive',
    embedUrl: 'https://drive.google.com/file/d/1bTMAHLmVTW1i2W6Au8JKQYTrArKy0e8Y/preview',
    externalUrl: 'https://drive.google.com/file/d/1bTMAHLmVTW1i2W6Au8JKQYTrArKy0e8Y/view',
  },
  {
    id: 'anfequi-2023',
    title: 'Conferencia en la XXV Conferencia Nacional de la ANFEQUI, A.C. (noviembre 2023)',
    platform: 'YouTube',
    embedUrl: 'https://www.youtube.com/embed/97EUyJr1pok',
    externalUrl: 'https://www.youtube.com/watch?v=97EUyJr1pok',
  },
  {
    id: 'simposio-vii',
    title: 'Participación en el VII Simposio «Tendencias en la búsqueda y desarrollo de fármacos» (junio 2021)',
    platform: 'Google Drive',
    embedUrl: 'https://drive.google.com/file/d/1rKec3NPJmDW-pFiekjY1iYJU-w49vT5r/preview',
    externalUrl: 'https://drive.google.com/file/d/1rKec3NPJmDW-pFiekjY1iYJU-w49vT5r/view',
  },
  {
    id: 'cncqb-2021',
    title: 'Participación en el 9no Congreso Nacional de Ciencias Químico Biológicas (octubre 2021)',
    platform: 'Google Drive',
    embedUrl: 'https://drive.google.com/file/d/1zDR2uo81aiibzkQtU3sTudDssByuQDQg/preview',
    externalUrl: 'https://drive.google.com/file/d/1zDR2uo81aiibzkQtU3sTudDssByuQDQg/view',
  },
]

const MAIN_DISEASE_LINES = [
  { name: 'Epilepsia', icon: Brain, tone: 'text-sky-700' },
  { name: 'Enfermedades autoinmunes', icon: ShieldAlert, tone: 'text-violet-700' },
  { name: 'Obesidad', icon: Activity, tone: 'text-amber-700' },
  { name: 'Hipertensión', icon: HeartPulse, tone: 'text-rose-700' },
]

const YEAR_FILTERS = [
  { id: 'all', label: 'Todas (29)' },
  { id: '2026', label: '2026' },
  { id: '2025', label: '2025' },
  { id: '2024', label: '2024' },
  { id: '2022-2023', label: '2022–2023' },
  { id: '2021', label: '2021' },
  { id: '2015-2020', label: '2015–2020' },
]

const RESEARCH_GALLERY = LAB_GALLERY.slice(1)

function highlightLeader(authors) {
  const parts = authors.split(/(Romo-Mancillas,\s*A\.)/g)
  return parts.map((part, i) =>
    /^Romo-Mancillas,\s*A\.$/.test(part) ? (
      <strong key={i} className="font-semibold text-zinc-100">
        {part}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    ),
  )
}

function VideoModal({ video, onClose }) {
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
      aria-labelledby="research-video-title"
      data-closing={closing || undefined}
      onClick={requestClose}
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-panel hud w-full max-w-5xl overflow-hidden rounded-2xl border border-line bg-surface"
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
          <div className="min-w-0">
            <p className="font-mono text-[11px] text-accent">{video.platform}</p>
            <h3 id="research-video-title" className="mt-0.5 truncate text-lg font-semibold text-zinc-100">
              {video.title}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={video.externalUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-xs text-zinc-200 transition-ui hover:border-accent/40 sm:inline-flex"
            >
              Abrir en {video.platform}
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
            <button type="button" onClick={requestClose} aria-label="Cerrar pantalla ampliada" className="tool-btn">
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="aspect-video w-full bg-black">
          <iframe
            src={video.embedUrl}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  )
}

function GalleryModal({ index, onChange, onClose }) {
  const [closing, requestClose] = useExitClose(onClose)
  const item = RESEARCH_GALLERY[index]

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') requestClose()
      else if (e.key === 'ArrowRight') onChange((index + 1) % RESEARCH_GALLERY.length)
      else if (e.key === 'ArrowLeft') onChange((index - 1 + RESEARCH_GALLERY.length) % RESEARCH_GALLERY.length)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [index, onChange, requestClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Galería fotográfica de investigación"
      data-closing={closing || undefined}
      onClick={requestClose}
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-panel relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-line bg-surface p-3 sm:p-4"
      >
        <div className="mb-3 flex items-center justify-between gap-4 px-1">
          <p className="font-mono text-xs text-zinc-400 tabular-nums">
            Imagen {String(index + 1).padStart(2, '0')} / {RESEARCH_GALLERY.length} · DACSIF-UAQ
          </p>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onChange((index - 1 + RESEARCH_GALLERY.length) % RESEARCH_GALLERY.length)}
              aria-label="Imagen anterior"
              className="tool-btn"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onChange((index + 1) % RESEARCH_GALLERY.length)}
              aria-label="Siguiente imagen"
              className="tool-btn"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
            <button type="button" onClick={requestClose} aria-label="Cerrar galería" className="tool-btn">
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="viewport flex items-center justify-center overflow-hidden p-2">
          <img
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            className="max-h-[74vh] w-auto rounded-md object-contain"
          />
        </div>
      </div>
    </div>
  )
}

export default function InvestigacionPage() {
  const bodyRef = useRef(null)
  useReveal(bodyRef)

  const [searchParams, setSearchParams] = useSearchParams()
  const [expandedVideo, setExpandedVideo] = useState(null)
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const yearFilter = searchParams.get('year') || 'all'
  const query = searchParams.get('q') || ''

  const setYearFilter = (nextYear) => {
    const next = new URLSearchParams(searchParams)
    if (nextYear === 'all') next.delete('year')
    else next.set('year', nextYear)
    setSearchParams(next, { replace: true })
  }

  const setQuery = (nextQuery) => {
    const next = new URLSearchParams(searchParams)
    if (!nextQuery) next.delete('q')
    else next.set('q', nextQuery)
    setSearchParams(next, { replace: true })
  }

  const filteredPubs = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PUBLICATIONS.filter((pub) => {
      if (yearFilter === '2026' && pub.year !== 2026) return false
      if (yearFilter === '2025' && pub.year !== 2025) return false
      if (yearFilter === '2024' && pub.year !== 2024) return false
      if (yearFilter === '2022-2023' && (pub.year < 2022 || pub.year > 2023)) return false
      if (yearFilter === '2021' && pub.year !== 2021) return false
      if (yearFilter === '2015-2020' && pub.year > 2020) return false
      if (!q) return true
      return (
        pub.title.toLowerCase().includes(q) ||
        pub.authors.toLowerCase().includes(q) ||
        pub.journal.toLowerCase().includes(q) ||
        String(pub.year).includes(q)
      )
    })
  }, [yearFilter, query])

  return (
    <>
      <PageHero
        eyebrow="investigacion"
        title="Investigación"
        subtitle="Divulgación, entrevistas, líneas de investigación y publicaciones científicas del grupo DACSIF-UAQ."
        image="/images/heroes/investigacion.webp"
        breadcrumbs={[{ label: 'Investigación' }]}
      />

      <div ref={bodyRef} className="mx-auto max-w-6xl 2xl:max-w-7xl px-5 py-12 sm:px-8 md:py-16">
        {/* 1. Las actividades de investigación, en nuestras palabras… */}
        <section data-reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-gradient text-2xl font-semibold tracking-tight sm:text-3xl">
              Las actividades de investigación, en nuestras palabras…
            </h2>
            <a
              href="https://twitter.com/rommantono"
              target="_blank"
              rel="noreferrer"
              translate="no"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-xs text-zinc-200 transition-ui hover:border-accent/40 hover:text-accent"
            >
              X / Twitter · @rommantono
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Entrevistas en medios impresos y radio (con reproductor de audio directo) */}
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="hud rounded-2xl border border-line bg-surface/90 p-5">
              <p className="flex items-center gap-2 font-mono text-xs text-accent">
                <Newspaper className="size-4" aria-hidden="true" />
                Entrevistas en medios de comunicación
              </p>
              <a
                href={PRESS_AND_RADIO[0].url}
                target="_blank"
                rel="noreferrer"
                className="group mt-3 flex items-start justify-between gap-3 rounded-xl border border-line bg-ink/50 p-4 transition-ui hover:border-accent/40"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-zinc-100 group-hover:text-accent">
                    Entrevista a medios impresos locales
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Capital Querétaro · Investigador de la UAQ diseña medicamentos contra enfermedades crónico-degenerativas
                  </p>
                </div>
                <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-zinc-500 group-hover:text-accent" aria-hidden="true" />
              </a>
            </div>

            <div className="hud rounded-2xl border border-line bg-surface/90 p-5">
              <p className="flex items-center gap-2 font-mono text-xs text-accent-3">
                <Headphones className="size-4" aria-hidden="true" />
                Invitaciones a programas de radio
              </p>
              <ul className="mt-3 space-y-3">
                {PRESS_AND_RADIO.slice(1).map((item) => (
                  <li key={item.title} className="rounded-xl border border-line bg-ink/50 p-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-zinc-100">«{item.title}»</p>
                        <p className="font-mono text-[11px] text-zinc-500">
                          {item.outlet} · {item.date}
                        </p>
                      </div>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Abrir audio en nueva pestaña: ${item.title}`}
                        className="shrink-0 rounded-md border border-line bg-surface p-1.5 text-zinc-400 transition-ui hover:border-accent/40 hover:text-accent"
                      >
                        <ExternalLink className="size-3.5" aria-hidden="true" />
                      </a>
                    </div>
                    <audio
                      controls
                      preload="none"
                      src={item.url}
                      aria-label={`Reproductor de audio: ${item.title}`}
                      className="mt-3 h-9 w-full"
                    >
                      Tu navegador no soporta audio integrado.
                    </audio>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 6 Videos reproducibles directamente en la página */}
          <div className="mt-10">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <h3 className="flex items-center gap-2 text-xl font-semibold text-zinc-100">
                <Video className="size-4 text-accent" aria-hidden="true" />
                Videos, entrevistas y ponencias
              </h3>
              <span className="font-mono text-xs text-zinc-500">Reproducción directa integrada</span>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {RESEARCH_VIDEOS.map((video) => (
                <article
                  key={video.id}
                  className="hud flex flex-col overflow-hidden rounded-2xl border border-line bg-surface/95"
                >
                  <div className="viewport relative aspect-video w-full overflow-hidden border-b border-line bg-black">
                    <iframe
                      src={video.embedUrl}
                      title={video.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-3 p-4 sm:p-5">
                    <div>
                      <span className="inline-block rounded-md border border-line bg-fg/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                        {video.platform}
                      </span>
                      <h4 className="mt-2 font-display text-lg font-semibold leading-snug text-zinc-100">
                        {video.title}
                      </h4>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-line/70 pt-3">
                      <button
                        type="button"
                        onClick={() => setExpandedVideo(video)}
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-300 transition-ui hover:text-accent"
                      >
                        <Maximize2 className="size-3.5" aria-hidden="true" />
                        Ver más grande
                      </button>
                      <a
                        href={video.externalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-zinc-500 transition-ui hover:text-accent"
                      >
                        Abrir en {video.platform}
                        <ExternalLink className="size-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Simposios en YouTube */}
          <div className="mt-8 rounded-2xl border border-line bg-surface/80 p-5 sm:p-6">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-zinc-100">
              <Tv className="size-4 text-rose-700" aria-hidden="true" />
              Trabajos en Simposios «Tendencias en la búsqueda y desarrollo de fármacos»
            </h3>
            <ul className="mt-4 grid gap-3 md:grid-cols-3">
              {[...SYMPOSIA_STREAMS].reverse().map((s) => (
                <li key={s.edition}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex h-full flex-col justify-between rounded-xl border border-line bg-ink/50 p-4 transition-ui hover:border-accent/40"
                  >
                    <div>
                      <span className="font-mono text-[11px] text-accent">
                        {s.edition} · {s.date}
                      </span>
                      <p className="mt-1.5 text-sm font-medium text-zinc-100 group-hover:text-accent">{s.title}</p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500 group-hover:text-accent">
                      Ver en YouTube
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 2. Líneas de investigación (texto fiel de la página original) */}
        <section data-reveal className="mt-16 border-t border-line pt-12">
          <p className="eyebrow">
            <span className="text-accent">~/</span>lineas-de-investigacion
          </p>
          <h2 className="text-gradient mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Líneas de investigación
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-300">
            En nuestro grupo de investigación aplicamos los conocimientos de la química farmacéutica para la búsqueda y
            optimización de moléculas activas contra padecimientos crónico-degenerativos:
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {MAIN_DISEASE_LINES.map(({ name, icon: Icon, tone }) => (
              <li key={name}>
                <MagicCard className="hud flex items-center gap-3.5 rounded-2xl border border-line bg-surface/90 p-5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-line bg-fg/[0.03]">
                    <Icon className={`size-5 ${tone}`} aria-hidden="true" />
                  </span>
                  <span className="font-display text-lg font-semibold text-zinc-100">{name}</span>
                </MagicCard>
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-4xl rounded-2xl border border-line bg-surface/75 p-5 text-sm leading-relaxed text-zinc-300 sm:text-base">
            Adicional a estas líneas principales, y dado a la experiencia inicial en química farmacéutica del fundador
            del grupo, también siguen activas las líneas de <strong className="text-zinc-100">enfermedades parasitarias</strong> y{' '}
            <strong className="text-zinc-100">cáncer</strong>. Asimismo, en estrecha colaboración con otros grupos de
            investigación, se tiene la línea de <strong className="text-zinc-100">farmacología in silico de productos naturales</strong>.
          </p>

          {/* Galería fotográfica de /main/research */}
          <div className="mt-10">
            <div className="mb-4 flex items-end justify-between gap-4">
              <h3 className="text-xl font-semibold text-zinc-100">Galería del grupo de investigación</h3>
              <span className="hidden font-mono text-xs text-zinc-500 sm:inline">
                Haz clic en cualquier imagen para ampliar
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {RESEARCH_GALLERY.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Ampliar: ${photo.alt}`}
                  className={`group relative aspect-[16/10] overflow-hidden rounded-xl border border-line focus-visible:ring-2 focus-visible:ring-accent ${
                    photo.contain ? 'bg-white p-1.5' : 'bg-surface'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-300 ease-[var(--ease-out)] can-hover:group-hover:scale-105 ${
                      photo.contain ? 'object-contain' : 'object-cover'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Publicaciones científicas desde la fundación del grupo */}
        <section data-reveal className="mt-16 border-t border-line pt-12">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow">
                <span className="text-accent">~/</span>publicaciones
              </p>
              <h2 className="text-gradient mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Publicaciones científicas desde la fundación del grupo
              </h2>
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-zinc-500" aria-hidden="true" />
              <input
                name="publicaciones-search"
                type="search"
                autoComplete="off"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por título, autor o revista…"
                aria-label="Buscar publicaciones científicas"
                className="h-10 w-full rounded-xl border border-line bg-surface pr-9 pl-10 text-sm text-zinc-100 placeholder:text-zinc-500 transition-ui focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/30 focus-visible:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-zinc-500 hover:text-zinc-100"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar por año">
              {YEAR_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={yearFilter === f.id}
                  onClick={() => setYearFilter(f.id)}
                  className={`rounded-full border px-3 py-1 font-mono text-xs tabular-nums transition-ui ${
                    yearFilter === f.id
                      ? 'border-accent/40 bg-accent/10 text-accent'
                      : 'border-line bg-surface/60 text-zinc-400 hover:border-fg/20 hover:text-zinc-100'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <p aria-live="polite" className="font-mono text-xs text-zinc-500 tabular-nums">
              {filteredPubs.length} {filteredPubs.length === 1 ? 'publicación' : 'publicaciones'}
            </p>
          </div>

          {filteredPubs.length === 0 ? (
            <div className="rounded-2xl border border-line bg-surface/60 p-8 text-center">
              <BookOpenText className="mx-auto size-7 text-zinc-500" aria-hidden="true" />
              <p className="mt-2 text-sm text-zinc-300">No se encontraron publicaciones con «{query}».</p>
              <button
                type="button"
                onClick={() => setSearchParams({}, { replace: true })}
                className="mt-4 rounded-lg border border-line px-3.5 py-1.5 text-xs font-medium text-accent transition-ui hover:border-accent/40"
              >
                Ver las 29 publicaciones
              </button>
            </div>
          ) : (
            <ol className="space-y-3">
              {filteredPubs.map((pub) => (
                <li
                  key={pub.id}
                  className="group rounded-2xl border border-line bg-surface/85 p-5 transition-ui hover:border-accent/35"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-zinc-500 tabular-nums">#{pub.id}</span>
                        <span className="rounded-md bg-accent/10 px-2 py-0.5 font-mono text-xs font-medium text-accent tabular-nums">
                          {pub.year}
                        </span>
                        <span className="font-mono text-xs font-medium text-zinc-300 italic">{pub.journal}</span>
                        <span className="font-mono text-xs text-zinc-500">{pub.citation}</span>
                      </div>

                      <h3 className="mt-2 text-lg font-semibold leading-snug text-zinc-100 transition-ui group-hover:text-accent">
                        <a href={pub.url} target="_blank" rel="noreferrer">
                          {pub.title}
                        </a>
                      </h3>

                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 sm:text-[13px]">
                        {highlightLeader(pub.authors)}
                      </p>
                    </div>

                    <a
                      href={pub.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Leer artículo ${pub.id}: ${pub.title}`}
                      className="inline-flex h-9 shrink-0 items-center gap-1.5 self-start rounded-lg border border-line bg-fg/[0.02] px-3 font-mono text-xs text-zinc-200 transition-ui hover:border-accent/40 hover:bg-accent/10 hover:text-accent"
                    >
                      Artículo
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>

      {expandedVideo && <VideoModal video={expandedVideo} onClose={() => setExpandedVideo(null)} />}
      {lightboxIndex !== null && (
        <GalleryModal
          index={lightboxIndex}
          onChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  )
}
