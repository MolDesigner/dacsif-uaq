import { useRef, useState } from 'react'
import { ArrowUpRight, Award, Check, Copy, ExternalLink, GraduationCap, Mail, MapPin, Send } from 'lucide-react'
import { CONTACT_INFO } from '../data/contact.js'
import { useReveal } from '../lib/motion.js'
import MagicCard from './magic/MagicCard.jsx'

export default function Contacto() {
  const revealRef = useRef(null)
  useReveal(revealRef)

  const [copied, setCopied] = useState(false)
  const [prefix, setPrefix] = useState(CONTACT_INFO.subjectPrefixes[0])

  const email = `${CONTACT_INFO.emailUser}@${CONTACT_INFO.emailDomain}`

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback ignored
    }
  }

  return (
    <section
      ref={revealRef}
      id="contacto"
      className="mx-auto max-w-6xl 2xl:max-w-7xl scroll-mt-20 px-5 py-16 sm:px-8 md:py-20"
    >
      <header data-reveal className="mb-10">
        <p className="eyebrow">
          <span className="text-accent">~/</span>contacto
        </p>
        <h2 className="text-gradient mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-[2.5rem] sm:leading-[1.1]">
          Responsable y ubicación del laboratorio
        </h2>
        <p className="mt-3 max-w-2xl text-pretty">
          ¿Dudas sobre clases, solicitudes de material de cursos previos o propuestas de colaboración científica?
          Ponte en contacto con el grupo DACSIF-UAQ.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Perfil del Dr. Antonio Romo-Mancillas */}
        <div data-reveal className="lg:col-span-7">
          <MagicCard className="hud h-full rounded-2xl border border-line bg-surface/90 p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="w-32 shrink-0 sm:w-36">
                <div className="hud rounded-xl border border-line bg-ink p-1.5">
                  <img
                    src="/images/dr-romo.jpg"
                    alt="Retrato del Dr. Antonio Romo-Mancillas"
                    loading="lazy"
                    className="aspect-[6/6.5] w-full rounded-lg object-cover"
                  />
                </div>
              </div>

              <div className="min-w-0 flex-1">
                <span className="inline-block rounded-full border border-line bg-fg/[0.03] px-3 py-0.5 font-mono text-[11px] text-zinc-400">
                  {CONTACT_INFO.role}
                </span>
                <h3 className="mt-2.5 text-2xl font-semibold text-zinc-100 sm:text-3xl">{CONTACT_INFO.leader}</h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  {CONTACT_INFO.profiles.map((p) => (
                    <a
                      key={p.label}
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-fg/[0.02] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-ui hover:border-accent/40 hover:text-accent"
                    >
                      {p.label}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Formación académica (estructura limpia en tarjetas) */}
            <div className="mt-7 border-t border-line pt-6">
              <p className="flex items-center gap-2 font-mono text-xs text-zinc-500">
                <GraduationCap className="size-4 text-accent" aria-hidden="true" />
                Formación académica
              </p>
              <ul className="mt-3 space-y-2.5">
                {CONTACT_INFO.degrees.map((deg) => (
                  <li
                    key={deg.title}
                    className="flex flex-col justify-between gap-1 rounded-xl border border-line bg-ink/50 px-4 py-3 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-sm font-semibold text-zinc-100">{deg.title}</p>
                      <p className="text-xs text-zinc-400">{deg.institution}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                      {deg.distinction && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/25 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-800">
                          <Award className="size-3" aria-hidden="true" />
                          {deg.distinction}
                        </span>
                      )}
                      <span className="font-mono text-xs font-medium text-accent">{deg.year}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Correo electrónico con asistente de asunto */}
            <div className="mt-6 rounded-xl border border-accent/25 bg-accent/[0.04] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
                  <Mail className="size-4 text-accent" aria-hidden="true" />
                  Correo electrónico
                </p>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-zinc-200 transition-ui hover:border-accent/40"
                >
                  {copied ? (
                    <>
                      <Check className="size-3.5 text-accent-3" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" />
                      Copiar correo
                    </>
                  )}
                </button>
              </div>

              <p className="mt-1.5 font-mono text-sm text-accent">{email}</p>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">{CONTACT_INFO.emailNote}</p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] text-zinc-500">Prefijo de asunto:</span>
                {CONTACT_INFO.subjectPrefixes.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setPrefix(tag)}
                    className={`rounded-md border px-2 py-0.5 font-mono text-[11px] transition-ui ${
                      prefix === tag
                        ? 'border-accent/40 bg-accent/15 text-accent'
                        : 'border-line bg-surface text-zinc-400 hover:text-zinc-100'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
                <a
                  href={`mailto:${email}?subject=${encodeURIComponent(`${prefix} `)}`}
                  className="ml-auto inline-flex h-9 items-center gap-1.5 rounded-lg bg-zinc-100 px-3.5 text-xs font-medium text-zinc-900 transition-ui hover:bg-zinc-200"
                >
                  <Send className="size-3.5" aria-hidden="true" />
                  Redactar correo
                </a>
              </div>
            </div>
          </MagicCard>
        </div>

        {/* Ubicación, enlaces institucionales y mapa */}
        <div data-reveal className="flex flex-col gap-6 lg:col-span-5">
          <div className="hud flex flex-1 flex-col rounded-2xl border border-line bg-surface/90 p-6">
            <p className="flex items-center gap-2 font-mono text-xs text-accent">
              <MapPin className="size-4" aria-hidden="true" />
              Ubicación
            </p>
            <h3 className="mt-2 text-xl font-semibold text-zinc-100">{CONTACT_INFO.location.office}</h3>
            <p className="mt-1 text-sm text-zinc-400">{CONTACT_INFO.location.campus}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={CONTACT_INFO.location.posgradoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-ink/50 px-3 py-1.5 text-xs text-zinc-200 transition-ui hover:border-accent/40 hover:text-accent"
              >
                Posgrado en CQB
                <ExternalLink className="size-3" />
              </a>
              <a
                href={CONTACT_INFO.location.uaqUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-ink/50 px-3 py-1.5 text-xs text-zinc-200 transition-ui hover:border-accent/40 hover:text-accent"
              >
                Sitio oficial UAQ
                <ExternalLink className="size-3" />
              </a>
            </div>

            <div className="viewport mt-5 flex-1 overflow-hidden border border-line">
              <iframe
                src={CONTACT_INFO.location.mapEmbedUrl}
                title="Mapa de ubicación — Facultad de Química, UAQ"
                loading="lazy"
                className="h-64 w-full border-0 lg:h-full lg:min-h-[260px]"
              />
            </div>

            <a
              href={CONTACT_INFO.location.mapOpenUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 self-end font-mono text-xs text-accent hover:underline"
            >
              Abrir en Google Maps
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <img
              src="/images/dr-romo-clase.jpg"
              alt="Sesión académica del Dr. Antonio Romo-Mancillas en campus UAQ"
              loading="lazy"
              className="aspect-[16/10] w-full rounded-xl border border-line object-cover"
            />
            <img
              src="/images/contacto-campus.jpg"
              alt="Facultad de Química, Universidad Autónoma de Querétaro"
              loading="lazy"
              className="aspect-[16/10] w-full rounded-xl border border-line object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
