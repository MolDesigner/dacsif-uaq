import { useRef, useState } from 'react'
import { ArrowUpRight, Award, Check, Copy, ExternalLink, GraduationCap, Mail, MapPin, Send } from 'lucide-react'
import { CONTACT_INFO } from '../data/contact.js'
import { useReveal } from '../lib/motion.js'
import PageHero from '../components/PageHero.jsx'
import MagicCard from '../components/magic/MagicCard.jsx'

export default function ContactoPage() {
  const bodyRef = useRef(null)
  useReveal(bodyRef)

  const [copied, setCopied] = useState(false)
  const [prefix, setPrefix] = useState(CONTACT_INFO.subjectPrefixes[0])
  const email = `${CONTACT_INFO.emailUser}@${CONTACT_INFO.emailDomain}`

  const copyEmail = async () => {
    let ok = false
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email)
        ok = true
      }
    } catch {
      ok = false
    }
    if (!ok) {
      try {
        const ta = document.createElement('textarea')
        ta.value = email
        ta.setAttribute('readonly', '')
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        ok = document.execCommand('copy')
        document.body.removeChild(ta)
      } catch {
        ok = false
      }
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2200)
  }

  return (
    <>
      <PageHero
        eyebrow="contacto"
        title="Contacto"
        subtitle="Dr. Antonio Romo-Mancillas · Facultad de Química, Universidad Autónoma de Querétaro."
        image="/images/heroes/contacto.webp"
        breadcrumbs={[{ label: 'Contacto' }]}
      />

      <div ref={bodyRef} className="mx-auto max-w-6xl 2xl:max-w-7xl px-5 py-12 sm:px-8 md:py-16">
        {/* Bloque 1: Retrato + Semblanza + Formación académica + Perfiles */}
        <section data-reveal>
          <MagicCard className="hud rounded-2xl border border-line bg-surface/90 p-6 sm:p-8">
            <div className="grid gap-8 md:grid-cols-12 md:items-start">
              <div className="flex flex-col gap-4 md:col-span-4 lg:col-span-3">
                <div className="hud rounded-xl border border-line bg-ink p-1.5">
                  <img
                    src="/images/dr-romo.jpg"
                    alt="Dr. Antonio Romo-Mancillas"
                    width={629}
                    height={674}
                    className="aspect-[6/6.5] w-full rounded-lg object-cover"
                  />
                </div>
                <img
                  src="/images/dr-romo-clase.jpg"
                  alt="Dr. Antonio Romo-Mancillas en sesión académica"
                  width={1280}
                  height={654}
                  loading="lazy"
                  className="aspect-[16/9] w-full rounded-xl border border-line object-cover"
                />
              </div>

              <div className="md:col-span-8 lg:col-span-9">
                <h2 className="text-gradient text-3xl font-semibold tracking-tight sm:text-4xl">
                  {CONTACT_INFO.leader}
                </h2>

                <div className="mt-6">
                  <p className="flex items-center gap-2 font-mono text-xs text-zinc-500">
                    <GraduationCap className="size-4 text-accent" aria-hidden="true" />
                    Formación académica
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {[...CONTACT_INFO.degrees].reverse().map((deg) => (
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
                          <span className="font-mono text-xs font-medium text-accent tabular-nums">{deg.year}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {CONTACT_INFO.profiles.slice(0, 2).map((p) => (
                    <a
                      key={p.label}
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-fg/[0.02] px-4 py-2 text-xs font-medium text-zinc-100 transition-ui hover:border-accent/40 hover:text-accent"
                    >
                      Perfil en {p.label}
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  ))}
                </div>

                {/* Correo electrónico */}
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
                          Copiar
                        </>
                      )}
                    </button>
                  </div>

                  <p translate="no" className="mt-1.5 font-mono text-sm text-accent">
                    {email}
                  </p>
                  <span aria-live="polite" className="sr-only">
                    {copied ? 'Correo copiado al portapapeles' : ''}
                  </span>
                  <p className="mt-2 text-xs text-zinc-400">({CONTACT_INFO.emailNote})</p>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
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
              </div>
            </div>
          </MagicCard>
        </section>

        {/* Bloque 2: Dirección institucional + Mapa + Fotografía del campus */}
        <section data-reveal className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="hud flex flex-col justify-between rounded-2xl border border-line bg-surface/90 p-6 lg:col-span-5">
            <div>
              <p className="flex items-center gap-2 font-mono text-xs text-accent">
                <MapPin className="size-4" aria-hidden="true" />
                Dirección
              </p>
              <h3 className="mt-3 text-xl font-semibold leading-snug text-zinc-100">
                {CONTACT_INFO.location.lab}
              </h3>
              <p className="mt-3 text-sm text-zinc-300">Cubículo 8, edificio 10. Facultad de Química</p>
              <p className="text-sm text-zinc-400">Centro Universitario, Universidad Autónoma de Querétaro</p>

              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={CONTACT_INFO.location.posgradoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-ink/50 px-3 py-1.5 text-xs text-zinc-200 transition-ui hover:border-accent/40 hover:text-accent"
                >
                  Posgrado en Ciencias Químico Biológicas
                  <ExternalLink className="size-3" />
                </a>
                <a
                  href={CONTACT_INFO.location.uaqUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-ink/50 px-3 py-1.5 text-xs text-zinc-200 transition-ui hover:border-accent/40 hover:text-accent"
                >
                  Universidad Autónoma de Querétaro
                  <ExternalLink className="size-3" />
                </a>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-xl border border-line">
              <img
                src="/images/contacto-campus.jpg"
                alt="Facultad de Química, Centro Universitario UAQ"
                width={664}
                height={716}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="hud flex flex-col rounded-2xl border border-line bg-surface/90 p-4 sm:p-5 lg:col-span-7">
            <div className="viewport flex-1 overflow-hidden border border-line">
              <iframe
                src={CONTACT_INFO.location.mapEmbedUrl}
                title="Ubicación — Facultad de Química, UAQ"
                loading="lazy"
                className="h-80 w-full border-0 lg:h-full lg:min-h-[380px]"
              />
            </div>
            <a
              href={CONTACT_INFO.location.mapOpenUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 self-end font-mono text-xs text-accent hover:underline"
            >
              Abrir ubicación en Google Maps
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </section>
      </div>
    </>
  )
}
