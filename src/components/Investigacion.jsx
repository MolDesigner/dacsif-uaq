import { useEffect, useRef, useState } from 'react'
import { Activity, Brain, ChevronLeft, ChevronRight, Dna, Flame, HeartPulse, Leaf, ShieldAlert, X } from 'lucide-react'
import { COMPLEMENTARY_LINES, LAB_GALLERY, PRIMARY_LINES } from '../data/research.js'
import useExitClose from '../hooks/useExitClose.js'
import { useReveal } from '../lib/motion.js'
import MagicCard from './magic/MagicCard.jsx'

const PRIMARY_ICONS = {
  epilepsia: Brain,
  autoinmunes: ShieldAlert,
  obesidad: Activity,
  hipertension: HeartPulse,
}

const COMP_ICONS = [Dna, Flame, Leaf]

function GalleryModal({ index, onChange, onClose }) {
  const [closing, requestClose] = useExitClose(onClose)
  const item = LAB_GALLERY[index]

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') requestClose()
      else if (e.key === 'ArrowRight') onChange((index + 1) % LAB_GALLERY.length)
      else if (e.key === 'ArrowLeft') onChange((index - 1 + LAB_GALLERY.length) % LAB_GALLERY.length)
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
      aria-label="Visor de galería del laboratorio"
      data-closing={closing || undefined}
      onClick={requestClose}
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-panel relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-line bg-surface p-3 sm:p-4"
      >
        <div className="mb-3 flex items-center justify-between gap-4 px-1">
          <p className="font-mono text-xs text-zinc-400">
            Foto {String(index + 1).padStart(2, '0')} / {LAB_GALLERY.length} · Laboratorio DACSIF-UAQ
          </p>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onChange((index - 1 + LAB_GALLERY.length) % LAB_GALLERY.length)}
              aria-label="Foto anterior"
              className="tool-btn"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => onChange((index + 1) % LAB_GALLERY.length)}
              aria-label="Siguiente foto"
              className="tool-btn"
            >
              <ChevronRight className="size-4" />
            </button>
            <button type="button" onClick={requestClose} aria-label="Cerrar visor" className="tool-btn">
              <X className="size-4" />
            </button>
          </div>
        </div>
        <div className="viewport flex items-center justify-center overflow-hidden p-2">
          <img
            src={item.src}
            alt={item.alt}
            className="max-h-[74vh] w-auto rounded-md object-contain"
          />
        </div>
      </div>
    </div>
  )
}

export default function Investigacion() {
  const revealRef = useRef(null)
  useReveal(revealRef)
  const [lightboxIndex, setLightboxIndex] = useState(null)

  return (
    <section ref={revealRef} id="investigacion" className="border-t border-line bg-surface/40">
      <div className="mx-auto max-w-6xl 2xl:max-w-7xl scroll-mt-20 px-5 py-16 sm:px-8 md:py-20">
        <header data-reveal className="mb-10">
          <p className="eyebrow">
            <span className="text-accent">~/</span>investigacion
          </p>
          <h2 className="text-gradient mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-[2.5rem] sm:leading-[1.1]">
            Líneas de investigación
          </h2>
          <p className="mt-3 max-w-3xl text-pretty">
            En nuestro grupo de investigación aplicamos los conocimientos de la química farmacéutica y el diseño
            computacional para la búsqueda y optimización de moléculas activas contra padecimientos crónico-degenerativos.
          </p>
        </header>

        {/* 4 líneas principales */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRIMARY_LINES.map((line, idx) => {
            const Icon = PRIMARY_ICONS[line.id] || Brain
            return (
              <div key={line.id} data-reveal>
                <MagicCard
                  as="article"
                  className="hud flex h-full flex-col rounded-2xl border border-line bg-surface/90 p-5 transition-ui hover:border-fg/15"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-xl border border-line bg-fg/[0.03]">
                      <Icon className={`size-5 ${line.tone}`} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      <span className={line.tone}>{String(idx + 1).padStart(2, '0')}</span> / 04
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-zinc-100">{line.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{line.description}</p>
                </MagicCard>
              </div>
            )
          })}
        </div>

        {/* Líneas adicionales y colaboraciones */}
        <div data-reveal className="mt-6 rounded-2xl border border-line bg-ink/50 p-5 sm:p-6">
          <p className="font-mono text-xs text-zinc-500">
            Líneas activas adicionales y colaboraciones multidisciplinarias
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {COMPLEMENTARY_LINES.map((item, i) => {
              const Icon = COMP_ICONS[i]
              return (
                <div key={item.title} className="flex items-start gap-3 rounded-xl border border-line bg-surface/80 p-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-fg/[0.03]">
                    <Icon className="size-4 text-accent-3" aria-hidden="true" />
                  </span>
                  <div>
                    <h4 className="font-display text-base font-semibold text-zinc-100">{item.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">{item.detail}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Galería del grupo de investigación */}
        <div data-reveal className="mt-12">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-accent">~/investigacion/galeria</p>
              <h3 className="mt-1 text-2xl font-semibold text-zinc-100">Nuestro grupo en imágenes</h3>
            </div>
            <p className="hidden font-mono text-xs text-zinc-500 sm:block">
              Haz clic en cualquier fotografía para ampliar
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {LAB_GALLERY.slice(0, 8).map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative aspect-[16/10] overflow-hidden rounded-xl border border-line focus-visible:ring-2 focus-visible:ring-accent ${
                  photo.contain ? 'bg-white p-1.5' : 'bg-surface'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className={`h-full w-full transition-transform duration-300 ease-[var(--ease-out)] can-hover:group-hover:scale-105 ${
                    photo.contain ? 'object-contain' : 'object-cover'
                  }`}
                />
                {idx === 7 && LAB_GALLERY.length > 8 && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/55 font-mono text-sm font-medium text-white backdrop-blur-[2px]">
                    +{LAB_GALLERY.length - 8} fotos más
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {lightboxIndex !== null && (
        <GalleryModal
          index={lightboxIndex}
          onChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </section>
  )
}
