# Third-Party Notices & Open-Source Licenses (`THIRD-PARTY-NOTICES.md`)

Manchu Studio standalone Astro templates do **not** bundle `node_modules/` inside downloadable ZIP archives. Buyers install the listed open-source dependencies directly from the npm registry via `pnpm install`. All third-party packages remain governed by their original licenses and copyright notices below.

---

## 1. Direct Runtime & Build Dependencies (`dependencies`)

| Package             | Version Range | Copyright Holder                    | License | Official License URL                                          | Commercial Use | Redistribution | Attribution Requirement                                      |
| ------------------- | ------------- | ----------------------------------- | ------- | ------------------------------------------------------------- | -------------- | -------------- | ------------------------------------------------------------ |
| `astro`             | `^7.5.1`      | Fred K. Schott & Astro Contributors | MIT     | https://github.com/withastro/astro/blob/main/LICENSE          | Permitted      | Permitted      | Preserve copyright & MIT notice in distributed source/copies |
| `tailwindcss`       | `^4.3.5`      | Tailwind Labs, Inc.                 | MIT     | https://github.com/tailwindlabs/tailwindcss/blob/main/LICENSE | Permitted      | Permitted      | Preserve copyright & MIT notice                              |
| `@tailwindcss/vite` | `^4.3.5`      | Tailwind Labs, Inc.                 | MIT     | https://github.com/tailwindlabs/tailwindcss/blob/main/LICENSE | Permitted      | Permitted      | Preserve copyright & MIT notice                              |
| `zod`               | `^4.6.7`      | Colin McDonnell                     | MIT     | https://github.com/colinhacks/zod/blob/main/LICENSE           | Permitted      | Permitted      | Preserve copyright & MIT notice                              |

## 2. Standalone Developer Tooling (`devDependencies`)

| Package                 | Version Range | Copyright Holder                 | License    | Official License URL                                                     | Commercial Use | Redistribution | Attribution Requirement              |
| ----------------------- | ------------- | -------------------------------- | ---------- | ------------------------------------------------------------------------ | -------------- | -------------- | ------------------------------------ |
| `@astrojs/check`        | `^0.9.12`     | Astro Contributors               | MIT        | https://github.com/withastro/language-tools/blob/main/LICENSE            | Permitted      | Permitted      | Preserve copyright & MIT notice      |
| `typescript`            | `^5.9.0`      | Microsoft Corporation            | Apache-2.0 | https://github.com/microsoft/TypeScript/blob/main/LICENSE.txt            | Permitted      | Permitted      | Preserve Apache-2.0 license & NOTICE |
| `eslint`                | `^10.0.0`     | OpenJS Foundation & contributors | MIT        | https://github.com/eslint/eslint/blob/main/LICENSE                       | Permitted      | Permitted      | Preserve copyright & MIT notice      |
| `eslint-plugin-astro`   | `^3.2.3`      | Yosuke Ota                       | MIT        | https://github.com/ota-meshi/eslint-plugin-astro/blob/main/LICENSE       | Permitted      | Permitted      | Preserve copyright & MIT notice      |
| `typescript-eslint`     | `^8.75.0`     | TypeScript ESLint Contributors   | MIT        | https://github.com/typescript-eslint/typescript-eslint/blob/main/LICENSE | Permitted      | Permitted      | Preserve copyright & MIT notice      |
| `prettier`              | `^3.0.0`      | James Long & contributors        | MIT        | https://github.com/prettier/prettier/blob/main/LICENSE                   | Permitted      | Permitted      | Preserve copyright & MIT notice      |
| `prettier-plugin-astro` | `^1.1.2`      | Astro Contributors               | MIT        | https://github.com/withastro/prettier-plugin-astro/blob/main/LICENSE     | Permitted      | Permitted      | Preserve copyright & MIT notice      |

## 3. Fonts, Icons & External CDNs

- **External Font CDNs / Font Files:** **None.** Zero Google Fonts, zero `@fontsource` packages, zero bundled `.woff2`/`.ttf` font files. All templates use system font stacks.
- **External Script/CSS CDNs:** **None.** Zero unpkg, jsDelivr, or remote stylesheet/script dependencies.
- **UI Icons (`src/components/ui/Icon.astro`):** 14 minimal inline 24×24 SVG stroke paths authored directly in `Icon.astro`. No external icon library package is installed or bundled.

## 4. Compliance Evidence

- Verified via direct inspection of all 7 `templates/*/package.json`, `packages/*/package.json`, `scripts/export-template.mjs`, and full-repository regex scans for external CDNs and `@font-face` declarations.
- Standalone exports ship `pnpm-lock.yaml` without `node_modules/`, so npm/pnpm preserves every upstream package's original `LICENSE` file upon installation.
