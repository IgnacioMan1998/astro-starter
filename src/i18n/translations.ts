export type Locale = 'es' | 'en';

export const translations = {
  es: {
    skip: 'Saltar al contenido',
    menu: 'Menú',
    cta: 'Hablemos',
    explore: 'Explorar',
    noteTitle: 'Una nota',
    noteBody: 'Plantilla base de demostración con adaptador de datos local/API validado con Zod.',
    footnote: 'Sitio base de demostración · Exportable de forma independiente',
    switchLabel: 'Switch to English',
    nav: {
      inicio: 'Inicio',
      servicios: 'Servicios',
      nosotros: 'Nosotros',
      contacto: 'Contacto',
    },
    home: {
      eyebrow: 'PLANTILLA BASE · ASTRO 7.5 + TAILWIND 4',
      title: 'Una base sólida para lanzar tu próximo sitio.',
      description:
        'Arquitectura estática en Astro con TypeScript estricto, marcado accesible (HTML semántico y navegación por teclado), internacionalización ES/EN y capa de datos desacoplada.',
      primaryCta: 'Explorar servicios',
      secondaryCta: 'Conocer el equipo',
      itemsKicker: 'DATOS DESACOPLADOS CON ZOD',
      itemsHeading: 'Contenido listo para local o API.',
      itemsIntro:
        'Estos elementos provienen de src/services/items.ts con soporte para DATA_SOURCE=local o DATA_SOURCE=api.',
      closingKicker: 'EL SIGUIENTE PASO',
      closingTitle: 'Construye con claridad desde el primer día.',
      closingCta: 'Empezar una conversación',
    },
  },
  en: {
    skip: 'Skip to content',
    menu: 'Menu',
    cta: 'Let us talk',
    explore: 'Explore',
    noteTitle: 'Demo notice',
    noteBody: 'Commercial starter template featuring a Zod validated local/API data adapter.',
    footnote: 'Starter demonstration site · Standalone export ready',
    switchLabel: 'Cambiar a español',
    nav: {
      inicio: 'Home',
      servicios: 'Services',
      nosotros: 'About',
      contacto: 'Contact',
    },
    home: {
      eyebrow: 'STARTER TEMPLATE · ASTRO 7.5 + TAILWIND 4',
      title: 'A solid foundation to launch your next website.',
      description:
        'Static Astro architecture with strict TypeScript, accessibility-minded markup (semantic HTML, keyboard navigation), ES/EN internationalization, and a decoupled data layer.',
      primaryCta: 'Explore services',
      secondaryCta: 'Meet the team',
      itemsKicker: 'DECOUPLED DATA WITH ZOD',
      itemsHeading: 'Content ready for local files or APIs.',
      itemsIntro:
        'These items load through src/services/items.ts supporting both DATA_SOURCE=local and DATA_SOURCE=api.',
      closingKicker: 'NEXT STEP',
      closingTitle: 'Build with clarity from day one.',
      closingCta: 'Start a conversation',
    },
  },
} as const;

export function t(locale: Locale) {
  return translations[locale] ?? translations.es;
}
