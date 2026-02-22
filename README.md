# Andres Camilo Pinto Montes - Portfolio

Portfolio bilingue (ES/EN) construido con Astro SSG + TypeScript, content collections tipadas y hero adaptativo (3D en desktop/tablet y fallback 2D en mobile o bajo condiciones de bajo rendimiento).

## Stack

- Astro (SSG) + TypeScript
- Astro Content Collections + Zod
- Tailwind (base) + CSS editorial custom
- GSAP + ScrollTrigger (reveals)
- Lenis (smooth scroll con fallback nativo)
- React Three Fiber + drei + three (hero 3D)
- i18n por rutas: `/es` y `/en`

## Requisitos

- Node.js 22+
- npm 10+

## Desarrollo local

```bash
npm install
npm run dev
```

## Build de produccion

```bash
npm run build
npm run preview
```

## Estructura principal

```text
/src
  /content
    /projects
    /notes
    /experience
    config.ts
  /i18n
  /components
    /ui
    /sections
    /three
  /layouts
  /pages
    /es
    /en
  /styles
  /utils
/public
  /og
  /cv
render.yaml
```

## Agregar un proyecto nuevo

1. Crear un archivo en `src/content/projects/` (idealmente uno por idioma).
2. Cumplir el schema en `src/content/config.ts`.
3. Usar `translationKey` igual en ES/EN para enlazar traducciones.
4. Incluir body en formato case study: contexto -> enfoque -> stack -> resultados -> aprendizajes -> enlaces.

Ejemplo minimo:

```mdx
---
locale: es
slug: nombre-proyecto
translationKey: nombre-proyecto
title: "Titulo"
summary: "Resumen corto"
date: 2026-02-01
featured: false
tags:
  - ML
stack:
  - Python
results:
  - "Resultado 1"
learnings:
  - "Aprendizaje 1"
---

## Contexto

Descripcion breve.
```

## i18n y SEO

- Rutas separadas: `/es/*` y `/en/*`
- `canonical` por pagina
- `hreflang` (`es`, `en`, `x-default`) en layout
- OpenGraph y Twitter cards
- `robots.txt` en `public/robots.txt`
- sitemap automatico con `@astrojs/sitemap`

## Hero 3D y fallback

`src/components/three/Hero.tsx` decide modo Basic cuando:

- viewport `< 768px`
- `prefers-reduced-motion: reduce`
- WebGL no disponible
- device low-end (memoria/nucleos)
- FPS bajo en chequeo inicial

Desktop/tablet elegible carga `Hero3D` en lazy + `client:visible`.
Mobile/reduced/WebGL-off usa `HeroBasic` (Canvas 2D).

## Deploy en Render (sitio estatico)

### Opcion A: usando `render.yaml`

1. Push del repo a GitHub.
2. En Render: **New +** -> **Blueprint**.
3. Seleccionar el repo.
4. Render detecta `render.yaml` y crea el servicio estatico.
5. Verificar variable `SITE_URL` con el dominio final (ej: `https://tu-sitio.onrender.com`).

### Opcion B: configuracion manual

1. En Render: **New +** -> **Static Site**.
2. Conectar repositorio GitHub.
3. Configurar:
   - Build Command: `npm ci && npm run build`
   - Publish Directory: `dist`
4. Agregar env var:
   - `SITE_URL=https://tu-sitio.onrender.com`
5. Deploy.

## Checklist performance / a11y

- [x] Hero 3D lazy y cap de DPR (`<= 1.5`)
- [x] Fallback 2D para mobile/reduced/WebGL-off/low-end
- [x] Degradacion elegante cuando fallan Lenis/GSAP
- [x] `prefers-reduced-motion` respetado
- [x] Skip link y foco visible
- [x] Contraste y tipografia legible
- [x] Rutas limpias por idioma con `hreflang`
- [x] Sitemap + robots

## TODOs opcionales

- RSS para notas/blog
- Generador automatico de OG por proyecto
- Analytics privacy-friendly (Plausible / Umami)
- Tema oscuro con tokens equivalentes
