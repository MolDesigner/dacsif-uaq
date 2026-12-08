import { CONTACT_INFO } from '../data/contact.js'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface/50">
      <div className="mx-auto flex max-w-6xl 2xl:max-w-7xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/images/uaq-logo.jpg"
            alt="Escudo UAQ"
            width={28}
            height={36}
            className="h-9 w-auto rounded-xs bg-white p-0.5 shadow-xs"
          />
          <div>
            <p className="font-mono text-sm font-medium text-zinc-100">
              DACSIF<span className="text-accent">-UAQ</span>
            </p>
            <p className="text-xs text-zinc-500">
              Laboratorio de Diseño Asistido por Computadora y Síntesis de Fármacos · FQ-UAQ
            </p>
          </div>
        </div>

        <ul className="flex flex-wrap gap-4 text-xs">
          {CONTACT_INFO.profiles.map((p) => (
            <li key={p.label}>
              <a
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="text-zinc-400 transition-ui hover:text-zinc-100"
              >
                {p.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#top" className="font-mono text-accent hover:underline">
              Volver arriba ↑
            </a>
          </li>
        </ul>
      </div>

      <div className="mx-auto flex max-w-6xl 2xl:max-w-7xl flex-col justify-between gap-2 border-t border-line px-5 py-5 font-mono text-xs text-zinc-500 sm:flex-row sm:px-8">
        <span>© {CURRENT_YEAR} Antonio Romo-Mancillas · DACSIF-UAQ</span>
        <span>Si usas el material de este sitio, recuerda la fuente :)</span>
      </div>
    </footer>
  )
}
