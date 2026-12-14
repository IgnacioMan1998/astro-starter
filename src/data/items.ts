import type { Item } from '../schemas/item';

export const localItems: Item[] = [
  {
    id: 'architecture',
    title: 'Static-first architecture',
    description:
      'Fast HTML generation with Astro 7, strict TypeScript, and zero unnecessary frontend frameworks.',
  },
  {
    id: 'data-adapter',
    title: 'Local or API data adapter',
    description:
      'Switch between local data and an external API via DATA_SOURCE with Zod 4 schema validation.',
  },
  {
    id: 'standalone-export',
    title: 'Standalone distribution',
    description: 'Ready to run, customize, and deploy independently without monorepo dependencies.',
  },
];
