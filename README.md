# DACSIF-UAQ · Rediseño Web

Portal académico y de investigación del **Laboratorio de Diseño Asistido por Computadora y Síntesis de Fármacos (DACSIF-UAQ)**, Facultad de Química, Universidad Autónoma de Querétaro (Dr. Antonio Romo-Mancillas).

## Stack tecnológico

- **React 19 + Vite 8**
- **Tailwind CSS v4** (modo claro *Research Lab* y modo oscuro azul noche)
- **GSAP (`ScrollTrigger`, `CustomEase`)** con soporte para `prefers-reduced-motion`
- **3Dmol.js** (visor molecular interactivo 3D de MRP4/ABCC4 · PDB `8IZ7`)
- **Lucide React**

## Secciones incluidas

- **Inicio:** Bienvenida institucional, visor molecular 3D interactivo y accesos rápidos.
- **Asignaturas:** Portal interactivo para *Química Orgánica III*, *Química Farmacéutica* y *Diseño de Fármacos* (Google Classroom, Google Forms, modal de calificaciones 2026-2 con Google Sheets, herramientas propias como *Activity Landscape Plotter* y material complementario), más catálogo completo de Licenciatura y Posgrado.
- **Cursos-talleres:** Historial de cursos precongreso y posgrado (2015–2022).
- **Investigación:** Líneas principales y colaborativas, más galería fotográfica con visor ampliable.
- **Publicaciones:** Bibliografía completa de 29 artículos arbitrados (2015–2026) con buscador en tiempo real y filtros por año.
- **Divulgación:** Modal de conferencias y videos, enlaces a simposios en YouTube, prensa y radio.
- **Contacto:** Perfil del Dr. Antonio Romo-Mancillas, formación académica, perfiles científicos, asistente de correo electrónico y mapa embebido de la Facultad de Química, UAQ.

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilar para producción

```bash
npm run build
npm run preview
```
