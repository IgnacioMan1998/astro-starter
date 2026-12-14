export interface WikiSection {
  heading: string;
  body: string;
  code?: string;
}

export interface WikiPage {
  slug: string;
  title: string;
  category: string;
  summary: string;
  sections: WikiSection[];
}

export const wikiPages: WikiPage[] = [
  {
    slug: 'getting-started',
    title: 'Getting Started',
    category: 'Foundations',
    summary:
      'Overview of Starter (astro-starter), included capabilities, fixed ports, and quickstart commands.',
    sections: [
      {
        heading: 'What Ships Inside astro-starter',
        body: 'Starter is a self-contained, static-first Astro 7.5 commercial template built for Foundational Astro Template. Every standalone package includes all commercial pages, 1 homepage variant (/), 25 MIT UI components in src/components/ui/, an interactive /ui-kit playground, this 8-guide /wiki, and English/Spanish internationalization.',
      },
      {
        heading: 'Quickstart Workflow',
        body: 'Install dependencies, generate Astro type definitions, and boot the local development server in under a minute:',
        code: 'pnpm install\npnpm sync       # Generate .astro/types.d.ts for VS Code IntelliSense\npnpm dev        # Local dev server on port 4327\npnpm check      # Astro Check + strict TypeScript\npnpm build      # Static production output in dist/',
      },
      {
        heading: 'Excluding /wiki, /ui-kit & /sections from Production',
        body: 'The Developer Wiki, UI Kit, and Reusable Sections pages are standalone routes under src/pages/wiki/, src/pages/ui-kit.astro, and src/pages/ui-kit.astro. No commercial page depends on them—delete those paths (or move them outside src/pages/) before running pnpm build to ship a lean customer website.',
        code: 'rm -rf src/pages/wiki src/pages/ui-kit.astro src/pages/sections.astro\npnpm check && pnpm build',
      },
    ],
  },
  {
    slug: 'installation',
    title: 'Installation & Editor Setup',
    category: 'Foundations',
    summary:
      'Node.js, pnpm 12, lockfile installation, and zero-error VS Code Astro TypeScript setup.',
    sections: [
      {
        heading: 'System Requirements',
        body: 'Requires Node.js 22.12+ (or 24+) and pnpm 12+. No Docker, Ruby, Python, or external database is required. pnpm-workspace.yaml pre-approves esbuild and sharp build scripts automatically.',
        code: 'node -v   # >= 22.12.0\npnpm -v   # 12.9.1\npnpm install --frozen-lockfile',
      },
      {
        heading: 'VS Code Configuration (.vscode/)',
        body: 'Each standalone package includes .vscode/extensions.json and .vscode/settings.json recommending astro-build.astro-vscode, dbaeumer.vscode-eslint, esbenp.prettier-vscode, and bradlc.vscode-tailwindcss. If VS Code ever flags JSX or Astro types after first opening:',
        code: 'pnpm sync\n# In VS Code Command Palette:\n# 1. TypeScript: Select TypeScript Version -> Use Workspace Version\n# 2. Astro: Restart Language Server',
      },
    ],
  },
  {
    slug: 'project-structure',
    title: 'Project Structure',
    category: 'Foundations',
    summary:
      'Complete directory layout of the standalone Astro project and responsibility of each folder.',
    sections: [
      {
        heading: 'Directory Map',
        body: 'Every file needed to develop, test, customize, and deploy Starter lives inside astro-starter/ with zero monorepo references:',
        code: 'astro-starter/\n├── .vscode/                 # Editor settings & recommended extensions\n├── docs/                    # Offline HTML (docs/index.html) & Markdown guides\n├── public/images/           # Optimized local photography & SVG assets\n├── src/\n│   ├── components/          # Sector components; feature folders (e.g. contact-form/) hold .astro + .ts + .css\n│   │   ├── ui/              # 89 reusable UI components; interactive ones in feature folders (ui/modal/, ui/drawer/ ...)\n│   │   └── ui-kit/          # Sections of the /ui-kit page\n│   ├── config/site.ts       # Site metadata, brand name, navigation & CTA routes\n│   ├── data/                # Typed catalog, blog, wiki & UI registry modules; data/pages/ holds page content\n│   ├── i18n/translations.ts # English (default) & Spanish translation strings\n│   ├── layouts/Layout.astro # Semantic shell, SEO, Open Graph, JSON-LD, hreflang\n│   ├── pages/               # Commercial routes, /es/, /blog, /ui-kit, /sections, /wiki\n│   ├── scripts/             # Browser-side TypeScript for pages (blog.ts, wiki.ts, ui-kit.ts, lib/)\n│   ├── styles/              # global.css, theme.css, tokens.css, motion.css; pages/ holds per-page CSS\n│   └── utils/               # Decoupled fetchJson, loadData & form validation helpers\n├── tests/                   # Standalone Node test runner smoke tests\n└── astro.config.mjs         # Site URL, Tailwind Vite plugin & compatibility redirects',
      },
    ],
  },
  {
    slug: 'branding-and-tokens',
    title: 'Branding & Design Tokens',
    category: 'Design System',
    summary:
      'Customize brand colors, surfaces, borders, radii, shadows, and logo marks via CSS tokens.',
    sections: [
      {
        heading: 'Semantic Token Architecture',
        body: 'Design tokens live in src/styles/tokens.css (shared semantic layer) and src/styles/global.css (sector-specific theme identity). Override custom properties in :root to rebrand every page and UI component simultaneously.',
        code: ':root {\n  --color-brand: #0f4c81;\n  --color-accent: #0f4c81;\n  --color-surface: #ffffff;\n  --color-surface-alt: #f4f6f8;\n  --radius-md: 0.75rem;\n  --shadow-md: 0 12px 32px rgba(15, 23, 42, 0.08);\n}',
      },
      {
        heading: 'Replacing Logo & Social Card',
        body: 'Update the brand wordmark/SVG in src/layouts/Layout.astro, replace public/favicon.svg for browser tabs, and replace public/og-image.svg (or a 1200x630 JPG/PNG) for social sharing previews.',
      },
    ],
  },
  {
    slug: 'components',
    title: 'Components & UI Kit',
    category: 'Design System',
    summary:
      'Overview of all 89 reusable Astro UI components, naming conventions, and interactive /ui-kit.',
    sections: [
      {
        heading: 'Using Bundled UI Components',
        body: 'All 25 MIT components live in src/components/ui/ and follow PascalCase filenames. Every interactive component scopes DOM queries per instance ID so multiple instances on the same page never collide.',
        code: '---\nimport Button from \'../components/ui/Button.astro\';\nimport Card from \'../components/ui/Card.astro\';\nimport Badge from \'../components/ui/Badge.astro\';\n---\n<Card title="Production Ready">\n  <Badge variant="success">Astro 7.5</Badge>\n  <p>Zero framework overhead, strict TypeScript props.</p>\n  <Button href="/contact">Get Started</Button>\n</Card>',
      },
      {
        heading: 'Inspecting Live Examples',
        body: 'Open /ui-kit in your local browser to test live interactive examples across all 25 component categories, inspect Props tables, and copy ready-to-paste Astro snippets.',
      },
    ],
  },
  {
    slug: 'internationalization',
    title: 'Internationalization (EN / ES)',
    category: 'Content & i18n',
    summary:
      'English default routes (/), Spanish routes (/es/), hreflang pairs, and adding new locales.',
    sections: [
      {
        heading: 'Bilingual Architecture',
        body: 'English is the default language at / while Spanish lives under /es/. Layout.astro automatically emits canonical URLs and <link rel="alternate" hreflang="en|es|x-default"> tags.',
      },
      {
        heading: 'Adding a Third Language (e.g. French /fr/)',
        body: 'Add a fr dictionary in src/i18n/translations.ts, create src/pages/fr/index.astro passing lang="fr" to Layout.astro, and add the hreflang="fr" link in Layout.astro.',
        code: '// src/pages/fr/index.astro\n<Layout title="Accueil — Starter" description="Version française." lang="fr">\n  ...\n</Layout>',
      },
    ],
  },
  {
    slug: 'deployment',
    title: 'Deployment',
    category: 'Operations',
    summary:
      'Verified static deployment instructions for Cloudflare Pages, Netlify, Vercel, and Nginx.',
    sections: [
      {
        heading: 'Static Hosting Settings',
        body: 'Because the site outputs pure static HTML/CSS/JS to dist/, it deploys anywhere without a Node runtime:',
        code: '# Build command:     pnpm build\n# Output directory:  dist\n# Node version:      22.12+\n# Required env:      PUBLIC_INDEXABLE=true',
      },
      {
        heading: 'Nginx Configuration Example',
        body: 'Serve dist/ directly with clean 404 handling and immutable caching for hashed Astro assets:',
        code: 'server {\n  listen 80;\n  root /var/www/astro-starter/dist;\n  index index.html;\n  error_page 404 /404.html;\n  location /_astro/ { add_header Cache-Control "public, max-age=31536000, immutable"; }\n  location / { try_files $uri $uri/ =404; }\n}',
      },
    ],
  },
  {
    slug: 'licensing',
    title: 'Licensing & Asset Credits',
    category: 'Operations',
    summary:
      'Product license draft, third-party open-source dependencies, and visual asset provenance.',
    sections: [
      {
        heading: 'Included License Documentation',
        body: 'Every standalone distribution ships with LICENSE (draft customer license subject to owner finalization), THIRD-PARTY-LICENSES.md (MIT/Apache-2.0 libraries), and LICENSES-ASSETS.md documenting the provenance and redistribution status of every local asset in public/images/.',
      },
    ],
  },
];
