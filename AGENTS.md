# AGENTS.md — Guía de personalización para STARTER

Este proyecto es una plantilla comercial independiente de **Base multipropósito** construida con **Astro 5 estático**, **TypeScript estricto** y **Tailwind CSS 4** (sin frameworks de UI).

## Reglas para agentes de IA y desarrolladores

1. **No introducir frameworks innecesarios** (React, Vue, Svelte) salvo requerimiento explícito del cliente.
2. **Conservar accesibilidad WCAG 2.2 AA**: mantener `<a class="skip">`, jerarquía de encabezados (`h1` único), `aria-current="page"`, foco visible y soporte `prefers-reduced-motion`.
3. **No simular envíos de formularios**: los formularios en `src/pages/[slug].astro` requieren configurar `PUBLIC_FORM_ENDPOINT` antes de producción.
4. **No incluir secretos** en variables `PUBLIC_` ni versionar archivos `.env`.

## Mapa rápido de personalización

- **Marca, navegación y SEO base:** `src/config/site.ts` y `src/layouts/Layout.astro` (incluye JSON-LD `WebSite`, Open Graph, `hreflang` y `favicon.svg`).
- **Colores, tipografía y espaciado:** `src/styles/global.css` (variables CSS en `:root`).
- **Internacionalización ES / EN:** `src/i18n/translations.ts` y `src/pages/en/index.astro`.
- **Variantes de portada:** `/`.
- **Imágenes y recursos locales:** `public/images/`, `public/favicon.svg` y `public/og-image.svg`. Sustituir por fotografías reales del negocio antes de publicar.
- **Indexación y dominio:** Configurar `site` en `astro.config.mjs` y `PUBLIC_INDEXABLE=true` en producción.

## Comandos de verificación

```bash
pnpm install
pnpm check
pnpm build
pnpm dev
```
