# Deployment Guide — Starter (astro-starter)

This template builds to pure static HTML, CSS, and lightweight JS (`dist/`), requiring **no Node server** in production.

## Cloudflare Pages
- Build command: `pnpm build`
- Output directory: `dist`
- Environment variables: `PUBLIC_INDEXABLE=true`, `PUBLIC_FORM_ENDPOINT=https://...`

## Netlify
- Build command: `pnpm build`
- Publish directory: `dist`

## Vercel
- Framework preset: Astro
- Build command: `pnpm build`
- Output directory: `dist`

## Static Web Hosting / Nginx
Upload the contents of `dist/` to any static host or Nginx server root:
```nginx
server {
  listen 80;
  root /var/www/astro-starter/dist;
  index index.html;
  error_page 404 /404.html;
  location / { try_files $uri $uri/ =404; }
}
```

> **Static vs SSR:** All pages are statically prerendered by default. If you later need server-side request rendering, install an official Astro adapter (`@astrojs/cloudflare`, `@astrojs/netlify`, or `@astrojs/node`) and set `output: 'server'` in `astro.config.mjs`.
