# AB_Arquitectos — Sitio corporativo

Sitio web corporativo para **AB_Arquitectos**, estudio de arquitectura y metodología BIM con sede en Montevideo, Uruguay. Desarrollado con Next.js (App Router), TypeScript, Tailwind CSS y Framer Motion.

## Requisitos

- Node.js 18.18 o superior (recomendado 20+)
- npm

## Instalación y ejecución

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000) en el navegador.

Otros comandos disponibles:

```bash
npm run build      # build de producción
npm run start       # servir el build de producción
npm run lint         # linting
npm run typecheck  # chequeo de tipos de TypeScript
```

## Estructura del proyecto

```
app/
  layout.tsx              → Metadata SEO, fuentes (Manrope, Space Grotesk, JetBrains Mono)
  page.tsx                → Ensambla todas las secciones de la home
  globals.css              → Estilos base y grilla tipo "blueprint"
  sitemap.ts / robots.ts    → SEO técnico
  api/contact/route.ts     → API route que recibe el formulario de contacto (simulada)
  proyectos/[slug]/page.tsx → Página dinámica de detalle de cada proyecto
  politica-de-privacidad/   → Página de política de privacidad (contenido de ejemplo)

components/
  Header.tsx, Hero.tsx, About.tsx, Services.tsx, Benefits.tsx,
  Process.tsx, Projects.tsx, Technologies.tsx, Clients.tsx,
  CTA.tsx, Contact.tsx, Footer.tsx
  ui/                       → Componentes reutilizables (Button, SectionTitle,
                               ServiceCard, ProjectCard, Container, Logo, Reveal, StatBadge)

data/
  site.ts          → Datos de contacto, navegación (EDITAR datos de la empresa acá)
  services.ts       → Los 10 servicios ofrecidos
  projects.ts        → Proyectos de ejemplo mostrados en la sección "Proyectos"
  technologies.ts    → Tecnologías, beneficios BIM, etapas de metodología y tipos de cliente
```

## Dónde modificar los datos de la empresa

Todo el contenido editable está centralizado en la carpeta `data/`, sin necesidad de tocar los componentes:

| Qué querés cambiar | Archivo |
|---|---|
| Teléfono, WhatsApp, correo, dirección, LinkedIn | [`data/site.ts`](data/site.ts) |
| Enlaces del menú de navegación | [`data/site.ts`](data/site.ts) |
| Servicios ofrecidos (títulos, descripciones, íconos) | [`data/services.ts`](data/services.ts) |
| Proyectos reales (imágenes, nombres, descripciones) | [`data/projects.ts`](data/projects.ts) |
| Tecnologías, beneficios BIM, etapas de metodología, tipos de cliente | [`data/technologies.ts`](data/technologies.ts) |

Los datos de contacto (teléfono, WhatsApp, correo, LinkedIn) aún son provisorios y están marcados con comentarios `// EDITAR` en `data/site.ts` — reemplazalos por los datos reales de la empresa en cuanto estén disponibles.

## Imágenes

Las imágenes son fotografías y modelos/renders BIM reales de proyectos del estudio, ubicadas en `public/images/projects/<slug-del-proyecto>/`. Cada proyecto en `data/projects.ts` define su imagen de portada (`image`) y una galería (`gallery`) con las vistas adicionales disponibles.

Para agregar un nuevo proyecto:

1. Colocá sus archivos en `public/images/projects/<slug-del-proyecto>/`.
2. Sumá la entrada correspondiente en `data/projects.ts` con `image`, `imageAlt` y `gallery`.

## Logo

El logo actual es un isotipo tipográfico ("AB") definido en [`components/ui/Logo.tsx`](components/ui/Logo.tsx). Para reemplazarlo por un archivo de imagen real:

1. Colocá el logo en `public/images/logo.svg` (o `.png`).
2. En `Logo.tsx`, reemplazá el bloque `<span>AB</span>` por un componente `<Image src="/images/logo.svg" ... />` de `next/image`.

## Formulario de contacto

El formulario (`components/Contact.tsx`) envía los datos a la API route local `app/api/contact/route.ts`, que actualmente **solo registra la consulta en el log del servidor** (no envía correos reales). El archivo incluye comentarios `// TODO` indicando cómo conectarlo a:

- **Formspree** (`https://formspree.io/f/{form_id}`)
- **Resend** (SDK de envío de correo transaccional)
- **EmailJS** (envío desde cliente o API REST)
- Una **API propia** / CRM de la empresa

## SEO

- Metadata, Open Graph y Twitter Card configurados en `app/layout.tsx`.
- `app/sitemap.ts` y `app/robots.ts` generan `/sitemap.xml` y `/robots.txt` automáticamente.
- Favicon temporal en `public/favicon.svg` (isotipo "AB") — reemplazar cuando exista el logo definitivo.
- HTML semántico, encabezados jerarquizados y textos alternativos en todas las imágenes.

## Verificación realizada

- ✅ `npm run typecheck` sin errores.
- ✅ `npm run build` genera el build de producción correctamente (14 rutas, SSG en páginas de proyecto).
- ✅ API de contacto probada: acepta envíos válidos (200) y rechaza envíos inválidos (400).
- ✅ Rutas de proyecto, página 404, sitemap, robots.txt y política de privacidad verificadas.
- ✅ Diseño responsive con Tailwind (mobile-first, breakpoints `sm`/`md`/`lg`).
