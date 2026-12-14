/** Fetch JSON with a bounded timeout. Validation belongs in the supplied adapter. */
export async function fetchJson(url, { timeout = 8000, signal, fetcher = fetch } = {}) {
  const controller = new AbortController();
  const abort = () => controller.abort(signal?.reason);
  if (signal?.aborted) abort();
  else signal?.addEventListener('abort', abort, { once: true });
  const timer = setTimeout(() => controller.abort(new Error('Tiempo de espera agotado')), timeout);
  try {
    const response = await fetcher(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error(`La API respondió con estado ${response.status}`);
    return await response.json();
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
  }
}
/** The adapter is responsible for validating external input and returning the internal model. */
export async function loadData({
  source = 'local',
  local,
  url,
  adapt = (value) => value,
  ...options
}) {
  if (source === 'local') return adapt(local);
  if (source !== 'api') throw new Error(`Fuente de datos desconocida: ${source}`);
  if (!url) throw new Error('API_BASE_URL es obligatorio cuando DATA_SOURCE=api');
  return adapt(await fetchJson(url, options));
}
export function normalizeSearch(value) {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}
export { isValidEmail, validateRequired, validateMinLength, validateForm } from './validation.js';
