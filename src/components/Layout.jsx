import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

const ROUTE_TITLES = {
  '/': 'DACSIF-UAQ · Diseño Asistido por Computadora y Síntesis de Fármacos',
  '/asignaturas': 'DACSIF-UAQ · Asignaturas',
  '/asignaturas/quimica-organica-3': 'DACSIF-UAQ · Química Orgánica III',
  '/asignaturas/quimica-organica-3/calificaciones': 'DACSIF-UAQ · Calificaciones 2026-II · Química Orgánica III',
  '/asignaturas/quimica-farmaceutica': 'DACSIF-UAQ · Química Farmacéutica',
  '/asignaturas/quimica-farmaceutica/calificaciones': 'DACSIF-UAQ · Calificaciones 2026-II · Química Farmacéutica',
  '/asignaturas/diseno-de-farmacos': 'DACSIF-UAQ · Diseño de fármacos',
  '/cursos-talleres': 'DACSIF-UAQ · Cursos-talleres',
  '/investigacion': 'DACSIF-UAQ · Investigación',
  '/contacto': 'DACSIF-UAQ · Contacto',
}

export default function Layout({ children }) {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.title = ROUTE_TITLES[pathname] || 'DACSIF-UAQ'
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="contenido-principal" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}
