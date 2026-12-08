import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import AsignaturasPage from './pages/AsignaturasPage.jsx'
import CourseDetailPage from './pages/CourseDetailPage.jsx'
import GradesPage from './pages/GradesPage.jsx'
import CursosTalleresPage from './pages/CursosTalleresPage.jsx'
import InvestigacionPage from './pages/InvestigacionPage.jsx'
import ContactoPage from './pages/ContactoPage.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/asignaturas" element={<AsignaturasPage />} />
          <Route path="/asignaturas/quimica-organica-3" element={<CourseDetailPage courseId="qo3" />} />
          <Route path="/asignaturas/quimica-organica-3/calificaciones" element={<GradesPage courseId="qo3" />} />
          <Route path="/asignaturas/quimica-farmaceutica" element={<CourseDetailPage courseId="pharmchem" />} />
          <Route path="/asignaturas/quimica-farmaceutica/calificaciones" element={<GradesPage courseId="pharmchem" />} />
          <Route path="/asignaturas/diseno-de-farmacos" element={<CourseDetailPage courseId="drugdesign" />} />
          <Route path="/cursos-talleres" element={<CursosTalleresPage />} />
          <Route path="/investigacion" element={<InvestigacionPage />} />
          <Route path="/contacto" element={<ContactoPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
