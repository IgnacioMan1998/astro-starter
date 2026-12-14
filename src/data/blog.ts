export interface BlogAuthor {
  slug: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
}

export interface BlogSection {
  id: string;
  heading: string;
  body: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  titleEs: string;
  category: string;
  categorySlug: string;
  tags: string[];
  author: string;
  date: string;
  mins: number;
  featured: boolean;
  image: string;
  excerpt: string;
  sections: BlogSection[];
}

export const blogBrand = 'Starter';
export const blogTagline =
  'Astro 7.5 architecture, Tailwind CSS 4 tokens, accessibility, and static-first engineering.';
export const blogAuthors: BlogAuthor[] = [
  {
    slug: 'clara-mendez',
    name: 'Clara Mendez',
    role: 'Design Systems Architect (Demo)',
    bio: 'Writes about semantic CSS tokens, accessible UI primitives, and bilingual site architecture.',
    avatar: '/images/starter-studio.jpg',
  },
  {
    slug: 'tomas-herrera',
    name: 'Tomas Herrera',
    role: 'Staff Frontend Engineer (Demo)',
    bio: 'Focuses on Astro 7.5 performance, Zod 4 data adapters, and automated quality gates.',
    avatar: '/images/starter-team.jpg',
  },
];
export const blogPosts: BlogPost[] = [
  {
    slug: 'astro-7-static-architecture',
    title: 'Why Static-First Astro 7.5 Scales Without Bloat',
    titleEs: 'Por qué Astro 7.5 estático escala sin sobrecarga',
    category: 'Architecture',
    tags: ['astro', 'performance', 'static'],
    author: 'clara-mendez',
    date: '2026-12-01',
    mins: 5,
    featured: true,
    excerpt:
      'Shipping pure semantic HTML and scoped CSS keeps commercial sites fast while preserving interactive ergonomics.',
    categorySlug: 'architecture',
    image: '/images/starter-studio.jpg',
    sections: [
      {
        id: 'context',
        heading: 'Context & Core Principle',
        body: "Shipping pure semantic HTML and scoped CSS keeps commercial sites fast while preserving interactive ergonomics. Within Starter's architecture practice, durable results come from clear framing, measurable constraints, and disciplined follow-through before scaling complexity.",
      },
      {
        id: 'practice',
        heading: 'Practical Workflow',
        body: 'Teams working on astro, performance, static benefit from explicit checklists, shared terminology, and lightweight weekly reviews. Documenting trade-offs alongside deliverables keeps stakeholders aligned and prevents avoidable rework.',
      },
      {
        id: 'checklist',
        heading: 'Field Implementation Notes',
        body: 'When applying "Why Static-First Astro 7.5 Scales Without Bloat" in day-to-day operations, start with one representative workflow, measure baseline friction, and iterate based on real feedback rather than assumptions. Pair quantitative indicators with qualitative notes so context survives handoffs.',
      },
      {
        id: 'takeaway',
        heading: 'Key Takeaway',
        body: 'Consistent architecture habits compound over quarters. Focus on repeatable standards around astro and performance so every release or client interaction feels intentional.',
      },
    ],
  },
  {
    slug: 'design-tokens-tailwind-4',
    title: 'Structuring Semantic Design Tokens with Tailwind CSS 4',
    titleEs: 'Tokens de diseño semánticos con Tailwind CSS 4',
    category: 'Design System',
    tags: ['tokens', 'css', 'theming'],
    author: 'clara-mendez',
    date: '2026-11-26',
    mins: 4,
    excerpt:
      'Centralize colors, fluid typography, and surface tokens so rebranding takes minutes instead of days.',
    categorySlug: 'design-system',
    image: '/images/starter-team.jpg',
    featured: false,
    sections: [
      {
        id: 'context',
        heading: 'Context & Core Principle',
        body: "Centralize colors, fluid typography, and surface tokens so rebranding takes minutes instead of days. Within Starter's design system practice, durable results come from clear framing, measurable constraints, and disciplined follow-through before scaling complexity.",
      },
      {
        id: 'practice',
        heading: 'Practical Workflow',
        body: 'Teams working on tokens, css, theming benefit from explicit checklists, shared terminology, and lightweight weekly reviews. Documenting trade-offs alongside deliverables keeps stakeholders aligned and prevents avoidable rework.',
      },
      {
        id: 'checklist',
        heading: 'Field Implementation Notes',
        body: 'When applying "Structuring Semantic Design Tokens with Tailwind CSS 4" in day-to-day operations, start with one representative workflow, measure baseline friction, and iterate based on real feedback rather than assumptions. Pair quantitative indicators with qualitative notes so context survives handoffs.',
      },
      {
        id: 'takeaway',
        heading: 'Key Takeaway',
        body: 'Consistent design system habits compound over quarters. Focus on repeatable standards around tokens and css so every release or client interaction feels intentional.',
      },
    ],
  },
  {
    slug: 'accessible-native-dialogs',
    title: 'Building Accessible Modals & Drawers with Native Dialog',
    titleEs: 'Modales y drawers accesibles con dialog nativo',
    category: 'Accessibility',
    tags: ['dialog', 'wcag', 'keyboard'],
    author: 'tomas-herrera',
    date: '2026-11-20',
    mins: 5,
    excerpt:
      'Focus restoration, Escape dismissal, and inert backdrops come built-in when using HTML dialog properly.',
    categorySlug: 'accessibility',
    image: '/images/starter-studio.jpg',
    featured: false,
    sections: [
      {
        id: 'context',
        heading: 'Context & Core Principle',
        body: "Focus restoration, Escape dismissal, and inert backdrops come built-in when using HTML dialog properly. Within Starter's accessibility practice, durable results come from clear framing, measurable constraints, and disciplined follow-through before scaling complexity.",
      },
      {
        id: 'practice',
        heading: 'Practical Workflow',
        body: 'Teams working on dialog, wcag, keyboard benefit from explicit checklists, shared terminology, and lightweight weekly reviews. Documenting trade-offs alongside deliverables keeps stakeholders aligned and prevents avoidable rework.',
      },
      {
        id: 'checklist',
        heading: 'Field Implementation Notes',
        body: 'When applying "Building Accessible Modals & Drawers with Native Dialog" in day-to-day operations, start with one representative workflow, measure baseline friction, and iterate based on real feedback rather than assumptions. Pair quantitative indicators with qualitative notes so context survives handoffs.',
      },
      {
        id: 'takeaway',
        heading: 'Key Takeaway',
        body: 'Consistent accessibility habits compound over quarters. Focus on repeatable standards around dialog and wcag so every release or client interaction feels intentional.',
      },
    ],
  },
  {
    slug: 'zod-4-data-adapters',
    title: 'Validating Local & API Data Adapters with Zod 4',
    titleEs: 'Validación de adaptadores locales y API con Zod 4',
    category: 'Engineering',
    tags: ['zod', 'typescript', 'api'],
    author: 'tomas-herrera',
    date: '2026-11-14',
    mins: 6,
    excerpt:
      'Switch cleanly between local demo records and production REST APIs with strict schema checks.',
    categorySlug: 'engineering',
    image: '/images/starter-team.jpg',
    featured: false,
    sections: [
      {
        id: 'context',
        heading: 'Context & Core Principle',
        body: "Switch cleanly between local demo records and production REST APIs with strict schema checks. Within Starter's engineering practice, durable results come from clear framing, measurable constraints, and disciplined follow-through before scaling complexity.",
      },
      {
        id: 'practice',
        heading: 'Practical Workflow',
        body: 'Teams working on zod, typescript, api benefit from explicit checklists, shared terminology, and lightweight weekly reviews. Documenting trade-offs alongside deliverables keeps stakeholders aligned and prevents avoidable rework.',
      },
      {
        id: 'checklist',
        heading: 'Field Implementation Notes',
        body: 'When applying "Validating Local & API Data Adapters with Zod 4" in day-to-day operations, start with one representative workflow, measure baseline friction, and iterate based on real feedback rather than assumptions. Pair quantitative indicators with qualitative notes so context survives handoffs.',
      },
      {
        id: 'takeaway',
        heading: 'Key Takeaway',
        body: 'Consistent engineering habits compound over quarters. Focus on repeatable standards around zod and typescript so every release or client interaction feels intentional.',
      },
    ],
  },
  {
    slug: 'bilingual-seo-hreflang',
    title: 'English-First & Spanish Localization Without SEO Drift',
    titleEs: 'Internacionalización EN/ES sin pérdida de SEO',
    category: 'i18n',
    tags: ['i18n', 'seo', 'hreflang'],
    author: 'clara-mendez',
    date: '2026-11-08',
    mins: 4,
    excerpt:
      'Pair canonical tags, hreflang alternates, and clean route structures for bilingual commercial websites.',
    categorySlug: 'i18n',
    image: '/images/starter-studio.jpg',
    featured: false,
    sections: [
      {
        id: 'context',
        heading: 'Context & Core Principle',
        body: "Pair canonical tags, hreflang alternates, and clean route structures for bilingual commercial websites. Within Starter's i18n practice, durable results come from clear framing, measurable constraints, and disciplined follow-through before scaling complexity.",
      },
      {
        id: 'practice',
        heading: 'Practical Workflow',
        body: 'Teams working on i18n, seo, hreflang benefit from explicit checklists, shared terminology, and lightweight weekly reviews. Documenting trade-offs alongside deliverables keeps stakeholders aligned and prevents avoidable rework.',
      },
      {
        id: 'checklist',
        heading: 'Field Implementation Notes',
        body: 'When applying "English-First & Spanish Localization Without SEO Drift" in day-to-day operations, start with one representative workflow, measure baseline friction, and iterate based on real feedback rather than assumptions. Pair quantitative indicators with qualitative notes so context survives handoffs.',
      },
      {
        id: 'takeaway',
        heading: 'Key Takeaway',
        body: 'Consistent i18n habits compound over quarters. Focus on repeatable standards around i18n and seo so every release or client interaction feels intentional.',
      },
    ],
  },
  {
    slug: 'progressive-motion-reduced',
    title: 'Subtle Progressive Motion That Respects Reduced Motion',
    titleEs: 'Animaciones progresivas que respetan reduced-motion',
    category: 'Design System',
    tags: ['motion', 'css', 'ux'],
    author: 'clara-mendez',
    date: '2026-11-02',
    mins: 4,
    excerpt:
      'Ensure every section stays visible without JavaScript while delivering smooth entrance transitions.',
    categorySlug: 'design-system',
    image: '/images/starter-team.jpg',
    featured: false,
    sections: [
      {
        id: 'context',
        heading: 'Context & Core Principle',
        body: "Ensure every section stays visible without JavaScript while delivering smooth entrance transitions. Within Starter's design system practice, durable results come from clear framing, measurable constraints, and disciplined follow-through before scaling complexity.",
      },
      {
        id: 'practice',
        heading: 'Practical Workflow',
        body: 'Teams working on motion, css, ux benefit from explicit checklists, shared terminology, and lightweight weekly reviews. Documenting trade-offs alongside deliverables keeps stakeholders aligned and prevents avoidable rework.',
      },
      {
        id: 'checklist',
        heading: 'Field Implementation Notes',
        body: 'When applying "Subtle Progressive Motion That Respects Reduced Motion" in day-to-day operations, start with one representative workflow, measure baseline friction, and iterate based on real feedback rather than assumptions. Pair quantitative indicators with qualitative notes so context survives handoffs.',
      },
      {
        id: 'takeaway',
        heading: 'Key Takeaway',
        body: 'Consistent design system habits compound over quarters. Focus on repeatable standards around motion and css so every release or client interaction feels intentional.',
      },
    ],
  },
  {
    slug: 'forms-without-fake-success',
    title: 'Honest Form Handling & Endpoint Configuration',
    titleEs: 'Formularios transparentes y endpoints configurables',
    category: 'Engineering',
    tags: ['forms', 'validation', 'security'],
    author: 'tomas-herrera',
    date: '2026-10-27',
    mins: 5,
    excerpt:
      'Validate inputs client-side and surface clear configuration instructions when PUBLIC_FORM_ENDPOINT is unset.',
    categorySlug: 'engineering',
    image: '/images/starter-studio.jpg',
    featured: false,
    sections: [
      {
        id: 'context',
        heading: 'Context & Core Principle',
        body: "Validate inputs client-side and surface clear configuration instructions when PUBLIC_FORM_ENDPOINT is unset. Within Starter's engineering practice, durable results come from clear framing, measurable constraints, and disciplined follow-through before scaling complexity.",
      },
      {
        id: 'practice',
        heading: 'Practical Workflow',
        body: 'Teams working on forms, validation, security benefit from explicit checklists, shared terminology, and lightweight weekly reviews. Documenting trade-offs alongside deliverables keeps stakeholders aligned and prevents avoidable rework.',
      },
      {
        id: 'checklist',
        heading: 'Field Implementation Notes',
        body: 'When applying "Honest Form Handling & Endpoint Configuration" in day-to-day operations, start with one representative workflow, measure baseline friction, and iterate based on real feedback rather than assumptions. Pair quantitative indicators with qualitative notes so context survives handoffs.',
      },
      {
        id: 'takeaway',
        heading: 'Key Takeaway',
        body: 'Consistent engineering habits compound over quarters. Focus on repeatable standards around forms and validation so every release or client interaction feels intentional.',
      },
    ],
  },
  {
    slug: 'composable-astro-sections',
    title: 'Composing Landing Pages from Reusable Astro Sections',
    titleEs: 'Composición de páginas con secciones reutilizables',
    category: 'Architecture',
    tags: ['sections', 'components', 'dx'],
    author: 'clara-mendez',
    date: '2026-10-20',
    mins: 4,
    excerpt:
      'Combine Hero, FeatureGrid, Pricing, FAQ, and CTA blocks without breaking visual hierarchy.',
    categorySlug: 'architecture',
    image: '/images/starter-team.jpg',
    featured: false,
    sections: [
      {
        id: 'context',
        heading: 'Context & Core Principle',
        body: "Combine Hero, FeatureGrid, Pricing, FAQ, and CTA blocks without breaking visual hierarchy. Within Starter's architecture practice, durable results come from clear framing, measurable constraints, and disciplined follow-through before scaling complexity.",
      },
      {
        id: 'practice',
        heading: 'Practical Workflow',
        body: 'Teams working on sections, components, dx benefit from explicit checklists, shared terminology, and lightweight weekly reviews. Documenting trade-offs alongside deliverables keeps stakeholders aligned and prevents avoidable rework.',
      },
      {
        id: 'checklist',
        heading: 'Field Implementation Notes',
        body: 'When applying "Composing Landing Pages from Reusable Astro Sections" in day-to-day operations, start with one representative workflow, measure baseline friction, and iterate based on real feedback rather than assumptions. Pair quantitative indicators with qualitative notes so context survives handoffs.',
      },
      {
        id: 'takeaway',
        heading: 'Key Takeaway',
        body: 'Consistent architecture habits compound over quarters. Focus on repeatable standards around sections and components so every release or client interaction feels intentional.',
      },
    ],
  },
  {
    slug: 'ci-quality-gates-astro',
    title: 'Zero-Warning CI Quality Gates with ESLint 10 & Prettier',
    titleEs: 'Puertas de calidad CI con ESLint 10 y Prettier',
    category: 'Engineering',
    tags: ['eslint', 'prettier', 'ci'],
    author: 'tomas-herrera',
    date: '2026-10-12',
    mins: 5,
    excerpt:
      'Automate formatting, linting, Astro Check, and standalone smoke tests on every commit.',
    categorySlug: 'engineering',
    image: '/images/starter-studio.jpg',
    featured: false,
    sections: [
      {
        id: 'context',
        heading: 'Context & Core Principle',
        body: "Automate formatting, linting, Astro Check, and standalone smoke tests on every commit. Within Starter's engineering practice, durable results come from clear framing, measurable constraints, and disciplined follow-through before scaling complexity.",
      },
      {
        id: 'practice',
        heading: 'Practical Workflow',
        body: 'Teams working on eslint, prettier, ci benefit from explicit checklists, shared terminology, and lightweight weekly reviews. Documenting trade-offs alongside deliverables keeps stakeholders aligned and prevents avoidable rework.',
      },
      {
        id: 'checklist',
        heading: 'Field Implementation Notes',
        body: 'When applying "Zero-Warning CI Quality Gates with ESLint 10 & Prettier" in day-to-day operations, start with one representative workflow, measure baseline friction, and iterate based on real feedback rather than assumptions. Pair quantitative indicators with qualitative notes so context survives handoffs.',
      },
      {
        id: 'takeaway',
        heading: 'Key Takeaway',
        body: 'Consistent engineering habits compound over quarters. Focus on repeatable standards around eslint and prettier so every release or client interaction feels intentional.',
      },
    ],
  },
  {
    slug: 'deploying-static-astro',
    title: 'Deploying Static Astro Builds to Cloudflare, Netlify & Nginx',
    titleEs: 'Despliegue estático en Cloudflare, Netlify y Nginx',
    category: 'Operations',
    tags: ['deployment', 'cdn', 'nginx'],
    author: 'tomas-herrera',
    date: '2026-10-05',
    mins: 4,
    excerpt:
      'Publish pure static dist/ artifacts with immutable asset caching and clean 404 handling.',
    categorySlug: 'operations',
    image: '/images/starter-team.jpg',
    featured: false,
    sections: [
      {
        id: 'context',
        heading: 'Context & Core Principle',
        body: "Publish pure static dist/ artifacts with immutable asset caching and clean 404 handling. Within Starter's operations practice, durable results come from clear framing, measurable constraints, and disciplined follow-through before scaling complexity.",
      },
      {
        id: 'practice',
        heading: 'Practical Workflow',
        body: 'Teams working on deployment, cdn, nginx benefit from explicit checklists, shared terminology, and lightweight weekly reviews. Documenting trade-offs alongside deliverables keeps stakeholders aligned and prevents avoidable rework.',
      },
      {
        id: 'checklist',
        heading: 'Field Implementation Notes',
        body: 'When applying "Deploying Static Astro Builds to Cloudflare, Netlify & Nginx" in day-to-day operations, start with one representative workflow, measure baseline friction, and iterate based on real feedback rather than assumptions. Pair quantitative indicators with qualitative notes so context survives handoffs.',
      },
      {
        id: 'takeaway',
        heading: 'Key Takeaway',
        body: 'Consistent operations habits compound over quarters. Focus on repeatable standards around deployment and cdn so every release or client interaction feels intentional.',
      },
    ],
  },
];

export function getAuthor(slug: string): BlogAuthor {
  return blogAuthors.find((a) => a.slug === slug) ?? blogAuthors[0];
}

export function getCategories(): { name: string; slug: string; count: number }[] {
  const map = new Map<string, { name: string; slug: string; count: number }>();
  for (const post of blogPosts) {
    const existing = map.get(post.categorySlug);
    if (existing) existing.count++;
    else map.set(post.categorySlug, { name: post.category, slug: post.categorySlug, count: 1 });
  }
  return [...map.values()];
}
