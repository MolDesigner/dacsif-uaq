import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowUpRight, ChevronDown, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { ACTIVE_COURSES, WORKSHOPS } from '../data/courses.js'
import { PUBLICATIONS } from '../data/research.js'

const SUB_COURSES = [
  { label: 'Química Orgánica III', to: '/asignaturas/quimica-organica-3' },
  { label: 'Química Farmacéutica', to: '/asignaturas/quimica-farmaceutica' },
  { label: 'Diseño de fármacos', to: '/asignaturas/diseno-de-farmacos' },
]

const NAV_ITEMS = [
  { label: 'Página principal', to: '/' },
  { label: 'Asignaturas', to: '/asignaturas', children: SUB_COURSES },
  { label: 'Cursos-talleres', to: '/cursos-talleres' },
  { label: 'Investigación', to: '/investigacion' },
  { label: 'Contacto', to: '/contacto' },
]

const SEARCH_PAGES = [
  { title: 'Página principal', subtitle: 'Inicio del portal DACSIF-UAQ', to: '/', kind: 'Página' },
  { title: 'Asignaturas', subtitle: 'Material de asignaturas de Licenciatura FQ-UAQ y Posgrado', to: '/asignaturas', kind: 'Página' },
  { title: 'Química Orgánica III', subtitle: 'Grupo 01 · Classroom, registro, calificaciones y material complementario', to: '/asignaturas/quimica-organica-3', kind: 'Asignatura' },
  { title: 'Calificaciones Finales 2026-2 · Química Orgánica III', subtitle: 'Hoja de cálculo y consideraciones', to: '/asignaturas/quimica-organica-3/calificaciones', kind: 'Calificaciones' },
  { title: 'Química Farmacéutica', subtitle: 'Grupo 01 · Classroom, registro, calificaciones y guías OMS', to: '/asignaturas/quimica-farmaceutica', kind: 'Asignatura' },
  { title: 'Calificaciones Finales 2026-2 · Química Farmacéutica', subtitle: 'Hoja de cálculo y consideraciones', to: '/asignaturas/quimica-farmaceutica/calificaciones', kind: 'Calificaciones' },
  { title: 'Diseño de fármacos', subtitle: 'Grupo 02 · Classroom, Activity Landscape Plotter, Dockamon, ChemMaster', to: '/asignaturas/diseno-de-farmacos', kind: 'Asignatura' },
  { title: 'Cursos-talleres', subtitle: 'Cursos precongreso y posgrado (2015–2022)', to: '/cursos-talleres', kind: 'Página' },
  { title: 'Investigación', subtitle: 'Videos, radio, líneas de investigación y 29 publicaciones científicas', to: '/investigacion', kind: 'Página' },
  { title: 'Contacto', subtitle: 'Dr. Antonio Romo-Mancillas · Formación, correo y mapa FQ-UAQ', to: '/contacto', kind: 'Página' },
]

const THEME_COLOR = { light: '#f8fafc', dark: '#05080f' }
const iconBtn = 'rounded-md p-2 text-zinc-400 transition-ui hover:bg-fg/5 hover:text-zinc-100'

function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')
  const next = theme === 'dark' ? 'light' : 'dark'

  const toggle = () => {
    document.documentElement.dataset.theme = next
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[next])
    try {
      localStorage.setItem('dacsif-theme', next)
    } catch {
      // ignore
    }
    setTheme(next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={next === 'dark' ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
      title={next === 'dark' ? 'Modo oscuro' : 'Modo claro'}
      className={iconBtn}
    >
      {theme === 'dark' ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
    </button>
  )
}

/* Command Palette / Buscador instantáneo (sin animación de entrada/salida,
   siguiendo emil-design-eng para acciones invocadas con atajo de teclado). */
function SiteSearchModal({ onClose }) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)
  const openerRef = useRef(null)
  const navigate = useNavigate()

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return SEARCH_PAGES.slice(0, 8)
    const out = []
    for (const p of SEARCH_PAGES) {
      if (p.title.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q)) out.push(p)
    }
    for (const c of ACTIVE_COURSES) {
      for (const r of [...c.tools, ...c.resources]) {
        if (r.name.toLowerCase().includes(q) || r.description.toLowerCase().includes(q)) {
          out.push({
            title: r.name,
            subtitle: `${c.name} · ${r.description}`,
            href: r.url,
            kind: 'Recurso',
          })
        }
      }
    }
    for (const w of WORKSHOPS) {
      if (w.course.toLowerCase().includes(q) || w.institution.toLowerCase().includes(q) || w.event.toLowerCase().includes(q)) {
        out.push({
          title: w.course,
          subtitle: `${w.event} (${w.date})`,
          to: '/cursos-talleres',
          kind: 'Curso',
        })
      }
    }
    for (const pub of PUBLICATIONS) {
      if (
        pub.title.toLowerCase().includes(q) ||
        pub.authors.toLowerCase().includes(q) ||
        pub.journal.toLowerCase().includes(q) ||
        String(pub.year).includes(q)
      ) {
        out.push({
          title: pub.title,
          subtitle: `${pub.journal} ${pub.citation}`,
          href: pub.url,
          kind: `Artículo ${pub.year}`,
        })
      }
    }
    return out.slice(0, 14)
  }, [query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  useEffect(() => {
    openerRef.current = document.activeElement
    if (window.matchMedia('(pointer: fine)').matches) inputRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      const el = openerRef.current
      if (el && typeof el.focus === 'function' && document.contains(el)) el.focus({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((i) => (results.length ? (i + 1) % results.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0))
      } else if (e.key === 'Enter' && results[activeIndex]) {
        const chosen = results[activeIndex]
        if (chosen.to) {
          navigate(chosen.to)
          onClose()
        } else if (chosen.href) {
          window.open(chosen.href, '_blank', 'noopener,noreferrer')
          onClose()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [activeIndex, navigate, onClose, results])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Buscar en DACSIF-UAQ"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-16 backdrop-blur-sm sm:pt-24"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="hud w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-surface"
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <Search className="size-4 shrink-0 text-accent" aria-hidden="true" />
          <input
            ref={inputRef}
            name="site-search"
            type="search"
            autoComplete="off"
            aria-label="Buscar asignaturas, herramientas o publicaciones"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar asignaturas, calificaciones, herramientas o publicaciones…"
            className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus-visible:outline-none"
          />
          <button type="button" onClick={onClose} aria-label="Cerrar búsqueda" className="tool-btn size-8 shrink-0">
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <p aria-live="polite" className="sr-only">
          {results.length} resultados disponibles
        </p>

        <ul className="max-h-[60vh] divide-y divide-line/60 overflow-y-auto p-2">
          {results.length === 0 ? (
            <li className="p-6 text-center text-sm text-zinc-500">Sin resultados para «{query}».</li>
          ) : (
            results.map((item, idx) => {
              const highlighted = idx === activeIndex
              const rowClass = `flex w-full items-start justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-ui ${
                highlighted ? 'bg-accent/10' : 'hover:bg-fg/5'
              }`
              return (
                <li key={`${item.title}-${idx}`} onMouseEnter={() => setActiveIndex(idx)}>
                  {item.to ? (
                    <Link to={item.to} onClick={onClose} className={rowClass}>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-zinc-100">{item.title}</p>
                        <p className="truncate text-xs text-zinc-500">{item.subtitle}</p>
                      </div>
                      <span className="shrink-0 rounded-md border border-line px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                        {item.kind}
                      </span>
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      onClick={onClose}
                      className={rowClass}
                    >
                      <div className="min-w-0">
                        <p className="flex items-center gap-1.5 truncate text-sm font-medium text-zinc-100">
                          <span className="truncate">{item.title}</span>
                          <ArrowUpRight className="size-3.5 shrink-0 text-accent" aria-hidden="true" />
                        </p>
                        <p className="truncate text-xs text-zinc-500">{item.subtitle}</p>
                      </div>
                      <span className="shrink-0 rounded-md border border-line px-2 py-0.5 font-mono text-[10px] text-accent">
                        {item.kind}
                      </span>
                    </a>
                  )}
                </li>
              )
            })
          )}
        </ul>
      </div>
    </div>
  )
}

export default function Navbar() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownHovered, setDropdownHovered] = useState(false)
  const [dropdownPinned, setDropdownPinned] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const dropdownRef = useRef(null)

  const dropdownOpen = dropdownHovered || dropdownPinned

  useEffect(() => {
    setMenuOpen(false)
    setDropdownHovered(false)
    setDropdownPinned(false)
  }, [pathname])

  useEffect(() => {
    const onPointerDown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownPinned(false)
        setDropdownHovered(false)
      }
    }
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((open) => !open)
      }
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setDropdownHovered(false)
        setDropdownPinned(false)
      }
    }
    const onResize = () => window.innerWidth >= 1024 && setMenuOpen(false)
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const isActive = (to) => {
    if (to === '/') return pathname === '/'
    return pathname === to || pathname.startsWith(`${to}/`)
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-ink/80 backdrop-blur-xl">
        <a
          href="#contenido-principal"
          className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:top-2 focus-visible:left-4 focus-visible:z-50 focus-visible:rounded-md focus-visible:border focus-visible:border-line focus-visible:bg-surface focus-visible:px-3 focus-visible:py-2 focus-visible:text-sm focus-visible:text-zinc-100"
        >
          Saltar al contenido
        </a>
        <nav
          aria-label="Navegación principal"
          className="mx-auto flex h-14 max-w-6xl 2xl:max-w-7xl items-center justify-between px-5 sm:px-8"
        >
          <Link to="/" translate="no" className="flex items-center gap-2.5 font-mono text-sm font-medium text-zinc-100">
            <img
              src="/images/uaq-logo.jpg"
              alt="Escudo UAQ"
              width={24}
              height={31}
              className="h-7 w-auto rounded-xs bg-white p-0.5 shadow-xs"
            />
            <span>
              DACSIF<span className="text-accent">-UAQ</span>
            </span>
          </Link>

          <ul className="hidden items-center divide-x divide-line text-[13px] lg:flex 2xl:text-sm">
            {NAV_ITEMS.map((item) => {
              const current = isActive(item.to)
              if (item.children) {
                return (
                  <li
                    key={item.to}
                    ref={dropdownRef}
                    className="relative px-1"
                    onMouseEnter={() => setDropdownHovered(true)}
                    onMouseLeave={() => setDropdownHovered(false)}
                  >
                    <div className="flex items-center">
                      <Link
                        to={item.to}
                        aria-current={current ? 'page' : undefined}
                        className={`relative rounded-l-md py-1.5 pr-1 pl-2.5 transition-[color,background-color,box-shadow] duration-200 ease-[var(--ease-out)] 2xl:pl-3 ${
                          current
                            ? 'bg-accent/10 text-accent shadow-[0_0_18px_-4px_var(--color-accent)]'
                            : 'text-zinc-400 hover:bg-fg/5 hover:text-zinc-100'
                        }`}
                      >
                        {item.label}
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-2 -bottom-[9px] h-0.5 rounded-full bg-accent transition-opacity duration-200 ${
                            current ? 'opacity-100' : 'opacity-0'
                          }`}
                        />
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          if (dropdownPinned) {
                            setDropdownPinned(false)
                            setDropdownHovered(false)
                          } else {
                            setDropdownPinned(true)
                          }
                        }}
                        aria-expanded={dropdownOpen}
                        aria-haspopup="menu"
                        aria-label="Desplegar subpáginas de Asignaturas"
                        className={`rounded-r-md py-1.5 pr-2 pl-1 transition-ui ${
                          current ? 'bg-accent/10 text-accent' : 'text-zinc-400 hover:bg-fg/5 hover:text-zinc-100'
                        }`}
                      >
                        <ChevronDown
                          className={`size-3.5 transition-transform duration-150 ease-[var(--ease-out)] ${
                            dropdownOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {dropdownOpen && (
                      <div className="absolute top-full left-1 z-50 w-60 pt-2">
                        <ul role="menu" className="popover-enter hud rounded-xl border border-line bg-surface p-1.5">
                          <li role="none">
                            <Link
                              role="menuitem"
                              to="/asignaturas"
                              className={`block rounded-lg px-3 py-2 text-xs font-medium transition-ui ${
                                pathname === '/asignaturas'
                                  ? 'bg-accent/10 text-accent'
                                  : 'text-zinc-300 hover:bg-fg/5 hover:text-zinc-100'
                              }`}
                            >
                              Todas las asignaturas
                            </Link>
                          </li>
                          <li role="separator" aria-hidden="true" className="my-1 border-t border-line" />
                          {item.children.map((sub) => (
                            <li key={sub.to} role="none">
                              <Link
                                role="menuitem"
                                to={sub.to}
                                className={`block rounded-lg px-3 py-2 text-xs transition-ui ${
                                  isActive(sub.to)
                                    ? 'bg-accent/10 font-medium text-accent'
                                    : 'text-zinc-400 hover:bg-fg/5 hover:text-zinc-100'
                                }`}
                              >
                                {sub.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                )
              }

              return (
                <li key={item.to} className="px-1">
                  <Link
                    to={item.to}
                    aria-current={current ? 'page' : undefined}
                    className={`relative block rounded-md px-2.5 py-1.5 transition-[color,background-color,box-shadow] duration-200 ease-[var(--ease-out)] 2xl:px-3 ${
                      current
                        ? 'bg-accent/10 text-accent shadow-[0_0_18px_-4px_var(--color-accent)]'
                        : 'text-zinc-400 hover:bg-fg/5 hover:text-zinc-100'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-2.5 -bottom-[9px] h-0.5 rounded-full bg-accent transition-opacity duration-200 ${
                        current ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Buscar en el sitio"
              title="Buscar en el sitio (Ctrl+K)"
              className="inline-flex items-center gap-2 rounded-md border border-line bg-fg/[0.02] px-2.5 py-1.5 text-xs text-zinc-400 transition-ui hover:border-accent/40 hover:text-zinc-100"
            >
              <Search className="size-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Buscar</span>
              <kbd className="hidden rounded border border-line px-1 font-mono text-[10px] text-zinc-500 md:inline">
                Ctrl&nbsp;K
              </kbd>
            </button>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="menu-movil"
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className={`${iconBtn} lg:hidden`}
            >
              {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <nav id="menu-movil" aria-label="Menú móvil" className="grid-enter border-t border-line bg-surface/95 lg:hidden">
            <ul className="mx-auto max-w-6xl space-y-1 px-5 py-4 sm:px-8">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={`flex min-h-10 items-center rounded-lg px-3 text-sm font-medium transition-ui ${
                      isActive(item.to)
                        ? 'bg-accent/10 text-accent'
                        : 'text-zinc-200 hover:bg-fg/5 hover:text-zinc-100'
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="mt-1 ml-4 space-y-1 border-l border-line pl-3">
                      {item.children.map((sub) => (
                        <li key={sub.to}>
                          <Link
                            to={sub.to}
                            className={`flex min-h-9 items-center rounded-md px-2.5 text-xs transition-ui ${
                              isActive(sub.to)
                                ? 'bg-accent/10 font-medium text-accent'
                                : 'text-zinc-400 hover:bg-fg/5 hover:text-zinc-100'
                            }`}
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div className="spectrum-line" aria-hidden="true" />
      </header>

      {searchOpen && <SiteSearchModal onClose={() => setSearchOpen(false)} />}
    </>
  )
}
