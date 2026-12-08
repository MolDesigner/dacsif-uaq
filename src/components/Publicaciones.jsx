import { useMemo, useRef, useState } from 'react'
import { ArrowUpRight, BookOpenText, Search, X } from 'lucide-react'
import { PUBLICATIONS } from '../data/research.js'
import { useReveal } from '../lib/motion.js'

const YEAR_FILTERS = [
  { id: 'all', label: 'Todas (29)' },
  { id: '2026', label: '2026' },
  { id: '2025', label: '2025' },
  { id: '2024', label: '2024' },
  { id: '2022-2023', label: '2022–2023' },
  { id: '2021', label: '2021' },
  { id: '2015-2020', label: '2015–2020' },
]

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

export default function Publicaciones() {
  const revealRef = useRef(null)
  useReveal(revealRef)

  const [yearFilter, setYearFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [showAll, setShowAll] = useState(false)

  const filtered = useMemo(() => {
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
        pub.area.toLowerCase().includes(q) ||
        String(pub.year).includes(q)
      )
    })
  }, [yearFilter, query])

  const visible = showAll || query.trim() || yearFilter !== 'all' ? filtered : filtered.slice(0, 8)

  return (
    <section
      ref={revealRef}
      id="publicaciones"
      className="mx-auto max-w-6xl 2xl:max-w-7xl scroll-mt-20 px-5 py-16 sm:px-8 md:py-20"
    >
      <header data-reveal className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow">
            <span className="text-accent">~/</span>publicaciones
          </p>
          <h2 className="text-gradient mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-[2.5rem] sm:leading-[1.1]">
            Publicaciones científicas
          </h2>
          <p className="mt-3 max-w-2xl text-pretty">
            Artículos arbitrados publicados desde la fundación del grupo DACSIF-UAQ (2015–2026). Filtra por año o busca
            por molécula, diana terapéutica, autor o revista.
          </p>
        </div>

        {/* Buscador en tiempo real */}
        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar BRAF, MRP4, epilepsia, MDPI…"
            aria-label="Buscar publicaciones científicas"
            className="h-11 w-full rounded-xl border border-line bg-surface pr-9 pl-10 text-sm text-zinc-100 placeholder:text-zinc-500 transition-ui focus:border-accent focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Limpiar búsqueda"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-zinc-500 hover:text-zinc-100"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>
      </header>

      {/* Filtros por año */}
      <div data-reveal className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar publicaciones por año">
          {YEAR_FILTERS.map((f) => {
            const active = yearFilter === f.id
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setYearFilter(f.id)}
                className={`rounded-full border px-3 py-1 font-mono text-xs transition-ui ${
                  active
                    ? 'border-accent/40 bg-accent/10 text-accent'
                    : 'border-line bg-surface/60 text-zinc-400 hover:border-fg/20 hover:text-zinc-100'
                }`}
              >
                {f.label}
              </button>
            )
          })}
        </div>
        <p className="font-mono text-xs text-zinc-500">
          Mostrando <strong className="text-zinc-200">{visible.length}</strong> de {filtered.length} resultados
        </p>
      </div>

      {/* Lista de publicaciones */}
      {visible.length === 0 ? (
        <div className="rounded-2xl border border-line bg-surface/60 p-10 text-center">
          <BookOpenText className="mx-auto size-8 text-zinc-500" />
          <p className="mt-3 text-sm text-zinc-300">No se encontraron publicaciones con «{query}».</p>
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setYearFilter('all')
            }}
            className="mt-4 rounded-lg border border-line px-3.5 py-1.5 text-xs font-medium text-accent hover:border-accent/40"
          >
            Restablecer filtros
          </button>
        </div>
      ) : (
        <ol className="grid-enter space-y-3">
          {visible.map((pub) => (
            <li
              key={pub.id}
              className="group rounded-2xl border border-line bg-surface/85 p-5 transition-ui hover:border-accent/35"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-accent/10 px-2 py-0.5 font-mono text-xs font-medium text-accent">
                      {pub.year}
                    </span>
                    <span className="font-mono text-xs font-medium text-zinc-300 italic">{pub.journal}</span>
                    <span className="font-mono text-xs text-zinc-500">{pub.citation}</span>
                    <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] text-zinc-500">
                      {pub.area}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-semibold leading-snug text-zinc-100 group-hover:text-accent transition-ui">
                    <a href={pub.url} target="_blank" rel="noreferrer" className="focus:outline-none">
                      {pub.title}
                    </a>
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-[13px]">
                    {highlightLeader(pub.authors)}
                  </p>
                </div>

                <a
                  href={pub.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Leer artículo: ${pub.title}`}
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 self-start rounded-lg border border-line bg-fg/[0.02] px-3 font-mono text-xs text-zinc-200 transition-ui hover:border-accent/40 hover:bg-accent/10 hover:text-accent"
                >
                  DOI / Artículo
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </li>
          ))}
        </ol>
      )}

      {/* Botón para expandir las 29 publicaciones */}
      {!query.trim() && yearFilter === 'all' && filtered.length > 8 && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-surface px-6 text-sm font-medium text-zinc-100 transition-ui hover:border-accent/40 hover:bg-accent/[0.06]"
          >
            {showAll ? 'Mostrar menos publicaciones' : `Ver las ${filtered.length} publicaciones completas`}
          </button>
        </div>
      )}
    </section>
  )
}
