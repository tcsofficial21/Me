<div align="center">

<img src="./public/profile.webp" alt="Paul Cespedes" width="112" height="112" style="border-radius: 26px;" />

# Paul Cespedes — Portafolio

**Minimalist Developer Portfolio · React 19 + TypeScript + Vite**

### 🔗 [Ver el sitio publicado](https://paul-cespedes.mainswift.workers.dev)

[![React 19](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite 6](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![CSS Scroll-Driven](https://img.shields.io/badge/CSS-Scroll--Driven-10B981?style=flat-square)](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations)
[![ES / EN](https://img.shields.io/badge/Idioma-ES%20%7C%20EN-38BDF8?style=flat-square)](#características)

[Características](#-características) · [Stack](#-stack-tecnológico) · [Estructura](#-estructura-del-proyecto) · [Desarrollo](#-desarrollo-local) · [Despliegue](#-despliegue) · [Contacto](#-contacto)

</div>

---

## ✨ Características

- **Diseño minimalista y terminal interactiva (`PaulCespedes:~$`):** estética oscura con acentos esmeralda/cian, esquinas continuas tipo Apple (`corner-shape: squircle` + radios concéntricos) y terminal real con comandos (`whoami`, `projects`, `slimfile`, `skills`, `contact`, `email`, `lang es|en`, `help`, `clear`), historial (`↑`/`↓`) y autocompletado (`Tab`).
- **Partículas interactivas en Canvas 2D (0 dependencias):** puntos luminosos con glow sutil que siguen y orbitan suavemente el cursor con física de resorte, soporte Retina (`devicePixelRatio`), pausa automática en segundo plano y respeto a `prefers-reduced-motion`.
- **Tipografía cinética y animaciones CSS Scroll-Driven:**
  - Revelado letra por letra en el nombre (`SplitLetters`) y subtítulo tipo máquina de escribir (`TypewriterRoles`).
  - Barra de progreso de scroll, frase destacada que se ilumina progresivamente, títulos desenmascarados por palabra y entrada cinematográfica en perspectiva 3D + zoom + enfoque (`@supports (animation-timeline: view())`).
- **Showcase técnico de SlimFile:** icono oficial integrado, pestañas interactivas (*Core*, *Arquitectura* con inspector de módulos, y *Stack & Seguridad* con comandos copiables de QA/EAS).
- **Más proyectos:** NotePlus (app de tareas para iOS y Android) y Supervivencia en las Islas (juego para Android en Godot), con capturas y tecnologías.
- **Bilingüe ES / EN:** detecta el idioma del navegador en la primera visita y recuerda la elección en `localStorage`.
- **Accesibilidad:** títulos animados legibles para lectores de pantalla, capturas y menú móvil manejables con teclado, y respeto a `prefers-reduced-motion`.
- **Seguridad y privacidad:** sin cookies, analítica ni recursos de terceros; cabeceras como `Content-Security-Policy` definidas en `public/_headers`.

---

## 🛠️ Stack Tecnológico

| Capa | Tecnología |
| :--- | :--- |
| **Frontend** | React 19 · TypeScript (Strict) · Vite 6 |
| **Estilos & Motion** | CSS puro · CSS Scroll-Driven Animations · `corner-shape: squircle` |
| **Visuales & Iconos** | Canvas 2D nativo (`CursorParticles`) · `lucide-react` |
| **Tipografía** | `Space Grotesk` · `Inter` · `JetBrains Mono` |

---

## 📁 Estructura del Proyecto

```text
.
├── public/
│   ├── favicon.svg              # Favicon minimalista estilo prompt
│   ├── og-image.jpg             # Imagen al compartir el enlace (1200×630)
│   ├── _headers                 # Cabeceras de seguridad para Cloudflare
│   ├── profile.webp             # Foto de perfil (Hero)
│   ├── slimfile/, noteplus/, island-survival/  # Capturas de los proyectos
│   └── slimfile-icon.webp       # Icono oficial de SlimFile
└── src/
    ├── App.tsx                  # Layout principal, estado ES/EN y copia de correo
    ├── fonts.css                # Fuentes servidas desde el propio sitio
    ├── index.css                # Tokens, squircles Apple, layout y animaciones scroll-driven
    ├── data/
    │   └── content.ts           # Contenido bilingüe centralizado (ES / EN)
    └── components/
        ├── Header.tsx           # Barra superior, prompt PaulCespedes:~$ y progreso de scroll
        ├── CursorParticles.tsx  # Canvas 2D con puntos luminosos orbitando el cursor
        ├── KineticText.tsx      # SplitLetters, ScrollWords y TypewriterRoles
        ├── InteractiveTerminal.tsx
        ├── SlimFileWorkbench.tsx
        ├── MoreProjects.tsx     # NotePlus y Supervivencia en las Islas
        ├── ScreenshotStrip.tsx  # Tira de capturas
        ├── SkillsMatrix.tsx
        ├── JourneyTimeline.tsx  # Línea de tiempo de la trayectoria
        └── ContactSection.tsx
```

---

## 🚀 Desarrollo Local

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor local
npm run dev

# O exponer en tu red local (para probar desde móvil/iPhone)
npm run dev -- --host

# 3. Compilar para producción
npm run build
npm run preview

# 4. Revisar antes de subir cambios (también se ejecuta en GitHub Actions)
npm run lint
npm test
```

---

## 🌐 Despliegue

Es una **SPA 100% estática** (sin backend ni base de datos), publicada en **Cloudflare Workers**: https://paul-cespedes.mainswift.workers.dev

- **Publicación automática:** cada cambio en `main` se compila y se publica solo con Cloudflare Workers Builds. Las demás ramas generan una vista previa.
- **Configuración:** `wrangler.jsonc` publica la carpeta `dist` y `public/_headers` define las cabeceras de seguridad.
- **Dominio:** la URL pública está en `SITE_URL`, dentro de `.env.production`. Se usa para `og:image`, `og:url` y `canonical`; cámbiala ahí si cambia el dominio.
- **Otros servicios:** también funciona en Vercel o Netlify con `npm run build` y la carpeta `dist`, pero allí hay que configurar las cabeceras según cada servicio.

---

## 📬 Contacto

- **Email:** [paul.cespedes@icloud.com](mailto:paul.cespedes@icloud.com)
- **GitHub:** [@tcsofficial21](https://github.com/tcsofficial21)
- **LinkedIn:** [paul-cespedes-563152333](https://www.linkedin.com/in/paul-cespedes-563152333)
- **X:** [@PaulDiego3535](https://x.com/PaulDiego3535)
- **SlimFile Privacidad:** [tcsofficial21.github.io](https://tcsofficial21.github.io/)
