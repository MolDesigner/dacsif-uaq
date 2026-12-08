import { useEffect, useRef, useState } from 'react'
import { Crosshair, Pause, Play, RotateCcw } from 'lucide-react'

const SPIN_AXIS = 'y'
const SITE_RADIUS = 4.2

const siteSelection = (ligand) => ({
  within: { distance: SITE_RADIUS, sel: { resn: ligand } },
  byres: true,
  not: { resn: ligand },
})

function frameSite(viewer, ligand, duration) {
  if (!ligand) {
    viewer.zoomTo({}, duration)
    return
  }
  viewer.zoomTo({ or: [{ resn: ligand }, siteSelection(ligand)] }, duration)
  viewer.center({ resn: ligand }, duration)
}

export default function ProteinViewer({ src = '/models/8iz7.pdb', ligand = 'ADP', caption = 'Estructura 3D de MRP4/ABCC4 (PDB 8IZ7)' }) {
  const hostRef = useRef(null)
  const viewerRef = useRef(null)
  const [status, setStatus] = useState('loading')
  const [spinning, setSpinning] = useState(true)

  useEffect(() => {
    let cancelled = false
    const host = hostRef.current

    const onWheel = (event) => {
      if (!event.ctrlKey && !event.metaKey) event.stopPropagation()
    }
    host.addEventListener('wheel', onWheel, { capture: true })

    async function load() {
      try {
        const [lib, response] = await Promise.all([import('3dmol'), fetch(src)])
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const data = await response.text()
        if (cancelled) return
        const $3Dmol = lib.createViewer ? lib : lib.default
        const viewer = $3Dmol.createViewer(host, { backgroundColor: '#03060b', backgroundAlpha: 0, antialias: true })
        viewer.addModel(data, 'pdb')
        viewer.setStyle({}, { cartoon: { color: 'spectrum', opacity: 0.96, thickness: 0.45 } })
        if (ligand) {
          const site = siteSelection(ligand)
          viewer.setStyle(site, {
            cartoon: { color: 'spectrum', opacity: 0.96, thickness: 0.45 },
            stick: { radius: 0.18, colorscheme: 'default' },
          })
          viewer.setStyle({ resn: ligand }, { stick: { colorscheme: 'greenCarbon', radius: 0.34 } })
        }
        viewer.zoomTo({}, 0)
        viewer.render()
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (!reduce) viewer.spin(SPIN_AXIS, 0.35)
        else setSpinning(false)
        viewerRef.current = viewer
        setStatus('ready')
      } catch {
        if (!cancelled) setStatus('error')
      }
    }
    load()

    return () => {
      cancelled = true
      host.removeEventListener('wheel', onWheel, { capture: true })
      viewerRef.current?.spin(false)
      viewerRef.current?.clear()
      viewerRef.current = null
      host.replaceChildren()
    }
  }, [src, ligand])

  const toggleSpin = () => {
    const viewer = viewerRef.current
    if (!viewer) return
    viewer.spin(spinning ? false : SPIN_AXIS, 0.35)
    setSpinning(!spinning)
  }

  const focusLigand = () => {
    const viewer = viewerRef.current
    if (!viewer || !ligand) return
    frameSite(viewer, ligand, 600)
  }

  const reset = () => {
    const viewer = viewerRef.current
    if (!viewer) return
    viewer.zoomTo({}, 600)
  }

  return (
    <div className="viewport relative aspect-[4/3] w-full overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgb(60_207_255/0.12),transparent_68%)]"
      />
      <div ref={hostRef} className="absolute inset-0" aria-label={caption} role="img" />
      {status !== 'ready' && (
        <p className="absolute inset-0 flex items-center justify-center font-mono text-xs text-zinc-500">
          {status === 'error' ? 'No se pudo cargar la estructura 3D.' : 'Cargando modelo molecular 3D…'}
        </p>
      )}
      <div className="absolute top-2.5 right-2.5 z-10 flex gap-1">
        <button type="button" onClick={toggleSpin} aria-label={spinning ? 'Pausar rotación' : 'Reanudar rotación'} title={spinning ? 'Pausar' : 'Girar'} className="tool-btn bg-ink/80 backdrop-blur-sm">
          {spinning ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
        </button>
        {ligand && (
          <button type="button" onClick={focusLigand} aria-label="Enfocar sitio de unión" title="Enfocar sitio de unión" className="tool-btn bg-ink/80 backdrop-blur-sm">
            <Crosshair className="size-3.5" />
          </button>
        )}
        <button type="button" onClick={reset} aria-label="Ver proteína completa" title="Proteína completa" className="tool-btn bg-ink/80 backdrop-blur-sm">
          <RotateCcw className="size-3.5" />
        </button>
      </div>
      <p className="pointer-events-none absolute bottom-2.5 left-3 hidden font-mono text-[10px] text-zinc-500 sm:block">
        Arrastra para rotar · Ctrl + rueda para zoom
      </p>
    </div>
  )
}
