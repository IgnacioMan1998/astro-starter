import { adaptItems } from '../adapters/items';
import { localItems } from '../data/items';
import type { Item } from '../schemas/item';
/** Server-side only. Do not expose API credentials in PUBLIC_ variables. */
export async function getItems(): Promise<Item[]> {
  const source = import.meta.env.DATA_SOURCE || 'local';
  if (source === 'local') return adaptItems(localItems);
  if (source !== 'api') throw new Error(`Fuente desconocida: ${source}`);
  const base = import.meta.env.API_BASE_URL;
  if (!base) throw new Error('Configura API_BASE_URL para usar la API');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const url = new URL('items', base.endsWith('/') ? base : `${base}/`);
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error(`Error de API: ${response.status}`);
    return adaptItems(await response.json());
  } finally {
    clearTimeout(timer);
  }
}
