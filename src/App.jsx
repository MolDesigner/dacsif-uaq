import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Asignaturas from './components/Asignaturas.jsx'
import CursosTalleres from './components/CursosTalleres.jsx'
import Investigacion from './components/Investigacion.jsx'
import Publicaciones from './components/Publicaciones.jsx'
import Divulgacion from './components/Divulgacion.jsx'
import Contacto from './components/Contacto.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Asignaturas />
        <CursosTalleres />
        <Investigacion />
        <Publicaciones />
        <Divulgacion />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}
