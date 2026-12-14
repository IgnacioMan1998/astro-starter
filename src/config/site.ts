export const site = {
  name: 'Starter',
  category: 'Astro Starter',
  title: 'A solid foundation to launch your next website.',
  description:
    'A lightweight, static-first Astro 7 foundation with strict TypeScript, Tailwind CSS 4, Zod data adapters, and EN/ES i18n.',
  descriptionEs:
    'Una base ligera en Astro 7 con TypeScript estricto, Tailwind CSS 4, adaptadores Zod e i18n EN/ES.',
  cta: 'Explore services',
  ctaLink: 'services',
  pages: [
    {
      label: 'Services',
      labelEs: 'Servicios',
      slug: 'services',
    },
    {
      label: 'About',
      labelEs: 'Nosotros',
      slug: 'about',
    },
    {
      label: 'Contact',
      labelEs: 'Contacto',
      slug: 'contact',
    },
  ],
} as const;
