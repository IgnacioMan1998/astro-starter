# Customization Guide — Starter

1. **Change brand colors & tokens:** Edit CSS custom properties in `src/styles/tokens.css` and `src/styles/global.css`.
2. **Change typography:** Update `--font-sans` / `--font-serif` in `src/styles/tokens.css` or import self-hosted fonts in `src/layouts/Layout.astro`.
3. **Replace logo & favicon:** Edit the brand mark in `src/layouts/Layout.astro` and replace `public/favicon.svg` & `public/og-image.svg`.
4. **Modify navigation & footer:** Update `src/config/site.ts` and `src/layouts/Layout.astro`.
5. **Replace demo images:** Swap local images in `public/images/` with your real business photography.
6. **Switch homepage variant:** Copy any variant (/) to `src/pages/index.astro`.
7. **Create a new page:** Add `src/pages/my-page.astro` wrapping content in `<Layout title="..." description="...">`.
8. **Use bundled UI components:** Import any of the 89 reusable Astro components from `src/components/ui/` (e.g. `Modal.astro`, `Drawer.astro`, `Tabs.astro`, `Button.astro`, `Alert.astro`).
9. **Configure form submission:** Set `PUBLIC_FORM_ENDPOINT` in your hosting environment. Without it, forms validate locally and display an honest demo notice.
10. **Add a language:** Extend `src/i18n/translations.ts`, add `hreflang` in `src/layouts/Layout.astro`, and create `src/pages/<lang>/index.astro`.
