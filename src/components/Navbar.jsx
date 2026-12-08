import { useEffect, useState } from 'react'
import { ExternalLink, Menu, Moon, Sun, X } from 'lucide-react'
import { CONTACT_INFO } from '../data/contact.js'

const NAV_ITEMS = [
  { label: 'Asignaturas', href: '#asignaturas' },
  { label: 'Cursos-talleres', href: '#cursos-talleres' },
  { label: 'Investigación', href: '#investigacion' },
  { label: 'Publicaciones', href: '#publicaciones' },
  { label: 'Divulgación', href: '#divulgacion' },
  { label: 'Contacto', href: '#contacto' },
]

const SECTION_IDS = NAV_ITEMS.map((item) => item.href.slice(1))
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
      // Ignore private mode storage errors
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
      {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  )
}

function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: '-32% 0px -60% 0px' },
    )
    sections.forEach((section) => io.observe(section))
    const atTop = () => window.scrollY < 120 && setActive(null)
    window.addEventListener('scroll', atTop, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', atTop)
    }
  }, [ids])
  return active
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event) => event.key === 'Escape' && setMenuOpen(false)
    const onResize = () => window.innerWidth >= 1024 && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-50 bg-ink/80 backdrop-blur-xl">
      <a
        href="#asignaturas"
        className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:top-2 focus-visible:left-4 focus-visible:z-50 focus-visible:rounded-md focus-visible:border focus-visible:border-line focus-visible:bg-surface focus-visible:px-3 focus-visible:py-2 focus-visible:text-sm focus-visible:text-zinc-100"
      >
        Saltar al contenido
      </a>
      <nav className="mx-auto flex h-14 max-w-6xl 2xl:max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 font-mono text-sm font-medium text-zinc-100">
          <img
            src="/images/uaq-logo.jpg"
            alt="Escudo UAQ"
            width={24}
            height={30}
            className="h-7 w-auto rounded-xs bg-white p-0.5 shadow-xs"
          />
          <span>
            DACSIF<span className="text-accent">-UAQ</span>
          </span>
        </a>

        <ul className="hidden items-center divide-x divide-line text-[13px] lg:flex 2xl:text-sm">
          {NAV_ITEMS.map((item) => {
            const current = active === item.href.slice(1)
            return (
              <li key={item.href} className="px-1">
                <a
                  href={item.href}
                  aria-current={current ? 'location' : undefined}
                  className={`relative block rounded-md px-2.5 py-1.5 transition-[color,background-color,box-shadow] duration-300 ease-[var(--ease-out)] 2xl:px-3 ${
                    current
                      ? 'bg-accent/10 text-accent shadow-[0_0_18px_-4px_var(--color-accent)]'
                      : 'text-zinc-400 hover:bg-fg/5 hover:text-zinc-100'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-2.5 -bottom-[9px] h-0.5 rounded-full bg-accent transition-opacity duration-300 ${
                      current ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-1">
          <a
            href={CONTACT_INFO.profiles[0].url}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-md border border-line bg-fg/[0.02] px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 transition-ui hover:border-accent/40 hover:text-zinc-100 sm:inline-flex"
          >
            ResearchGate
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="menu-movil"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className={`${iconBtn} lg:hidden`}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <nav id="menu-movil" aria-label="Secciones" className="grid-enter border-t border-line lg:hidden">
          <ul className="mx-auto grid max-w-6xl 2xl:max-w-7xl grid-cols-2 gap-1 px-5 py-3 sm:grid-cols-3 sm:px-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active === item.href.slice(1) ? 'location' : undefined}
                  className={`flex min-h-11 items-center rounded-md px-3 text-[15px] transition-ui ${
                    active === item.href.slice(1)
                      ? 'bg-accent/10 text-accent'
                      : 'text-zinc-300 hover:bg-fg/5 hover:text-zinc-100'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <div className="spectrum-line" aria-hidden="true" />
    </header>
  )
}
