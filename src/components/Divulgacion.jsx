import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ExternalLink, Headphones, Newspaper, Play, Smile, Tv, Video, X } from 'lucide-react'
import { CONTACT_INFO } from '../data/contact.js'
import { PRESS_AND_RADIO, SYMPOSIA_STREAMS, VIDEOS } from '../data/research.js'
import useExitClose from '../hooks/useExitClose.js'
import { useReveal } from '../lib/motion.js'
import MagicCard from './magic/MagicCard.jsx'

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
      aria-labelledby="video-modal-title"
      data-closing={closing || undefined}
      onClick={requestClose}
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-panel hud w-full max-w-4xl overflow-hidden rounded-2xl border border-line bg-surface"
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
          <div className="min-w-0">
            <p className="font-mono text-[11px] text-accent">
              {video.platform} · {video.date}
            </p>
            <h3 id="video-modal-title" className="mt-0.5 truncate text-lg font-semibold text-zinc-100">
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
              <ExternalLink className="size-3.5" />
            </a>
            <button type="button" onClick={requestClose} aria-label="Cerrar video" className="tool-btn">
              <X className="size-4" />
            </button>
          </div>
        </div>
        <div className="aspect-video w-full bg-black">
          <iframe
            src={video.embedUrl}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  )
}

export default function Divulgacion() {
  const revealRef = useRef(null)
  useReveal(revealRef)
  const [activeVideo, setActiveVideo] = useState(null)

  return (
    <section ref={revealRef} id="divulgacion" className="border-t border-line bg-surface/40">
      <div className="mx-auto max-w-6xl 2xl:max-w-7xl scroll-mt-20 px-5 py-16 sm:px-8 md:py-20">
        <header data-reveal className="mb-10">
          <p className="eyebrow">
            <span className="text-accent">~/</span>divulgacion
          </p>
          <h2 className="text-gradient mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-[2.5rem] sm:leading-[1.1]">
            Las actividades de investigación, en nuestras palabras
          </h2>
          <p className="mt-3 max-w-2xl text-pretty">
            Conferencias, ponencias en simposios, entregas de premios, entrevistas en prensa escrita y programas de radio
            sobre diseño de fármacos asistido por computadora.
          </p>
        </header>

        {/* Videos y conferencias (carga diferida al hacer clic para máxima velocidad) */}
        <div data-reveal>
          <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold text-zinc-100">
            <Video className="size-4 text-accent" aria-hidden="true" />
            Conferencias, entrevistas y ponencias en video
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {VIDEOS.map((video) => (
              <MagicCard
                key={video.id}
                as="button"
                type="button"
                onClick={() => setActiveVideo(video)}
                className="hud group flex flex-col rounded-2xl border border-line bg-surface/90 p-5 text-left transition-ui hover:border-accent/40"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="rounded-md border border-line bg-fg/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                    {video.date}
                  </span>
                  <span className="inline-flex size-9 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent transition-ui group-hover:bg-accent group-hover:text-white">
                    <Play className="size-4 translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
                <h4 className="mt-4 font-display text-lg font-semibold leading-snug text-zinc-100 group-hover:text-accent transition-ui">
                  {video.title}
                </h4>
                <p className="mt-1.5 text-xs text-zinc-400">{video.subtitle}</p>
                <p className="mt-auto pt-4 font-mono text-[11px] text-zinc-500">
                  Reproducir ({video.platform}) →
                </p>
              </MagicCard>
            ))}
          </div>
        </div>

        {/* Simposios en YouTube + Prensa y Radio */}
        <div data-reveal className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-line bg-surface/80 p-6">
            <h3 className="flex items-center gap-2 text-xl font-semibold text-zinc-100">
              <Tv className="size-5 text-rose-700" aria-hidden="true" />
              Simposios "Tendencias en la búsqueda y desarrollo de fármacos"
            </h3>
            <ul className="mt-4 space-y-3">
              {SYMPOSIA_STREAMS.map((s) => (
                <li key={s.edition}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-start justify-between gap-3 rounded-xl border border-line bg-ink/50 p-3.5 transition-ui hover:border-accent/40"
                  >
                    <div>
                      <span className="font-mono text-[11px] text-accent">
                        {s.edition} · {s.date}
                      </span>
                      <p className="mt-1 text-sm font-medium text-zinc-100 group-hover:text-accent">{s.title}</p>
                    </div>
                    <ArrowUpRight className="mt-1 size-4 shrink-0 text-zinc-500 group-hover:text-accent" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-surface/80 p-6">
            <h3 className="flex items-center gap-2 text-xl font-semibold text-zinc-100">
              <Headphones className="size-5 text-accent-3" aria-hidden="true" />
              Prensa escrita y programas de radio
            </h3>
            <ul className="mt-4 space-y-3">
              {PRESS_AND_RADIO.map((item) => (
                <li key={item.title}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-start justify-between gap-3 rounded-xl border border-line bg-ink/50 p-3.5 transition-ui hover:border-accent/40"
                  >
                    <div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
                        {item.kind === 'Prensa' ? (
                          <Newspaper className="size-3 text-accent" />
                        ) : (
                          <Headphones className="size-3 text-accent-3" />
                        )}
                        {item.outlet} · {item.date}
                      </span>
                      <p className="mt-1 text-sm font-medium text-zinc-100 group-hover:text-accent">{item.title}</p>
                    </div>
                    <ArrowUpRight className="mt-1 size-4 shrink-0 text-zinc-500 group-hover:text-accent" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Nota de humor científico (conservada de la portada original) */}
        <div data-reveal className="mt-8">
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-ink/70 p-5 sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-amber-700">
                <Smile className="size-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-zinc-100">
                  ¿Te quieres reír un poco? Humor en el diseño de fármacos (en inglés)
                </p>
                <p className="text-xs text-zinc-400">
                  Recomendación clásica del laboratorio: <em>The devil&apos;s drug development dictionaries</em>.
                </p>
              </div>
            </div>
            <a
              href={CONTACT_INFO.humorUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line bg-surface px-3.5 py-2 text-xs font-medium text-zinc-100 transition-ui hover:border-accent/40 hover:text-accent"
            >
              Visitar diccionario
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {activeVideo && <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />}
    </section>
  )
}
