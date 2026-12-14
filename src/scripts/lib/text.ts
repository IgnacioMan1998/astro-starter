/** Lower-cases, trims and strips diacritics so that "Diseño" matches "diseno". */
export function normalizeSearchText(value: string): string {
  return value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

/** True when `haystack` contains `query` after normalization (an empty query matches all). */
export function matchesSearch(haystack: string | undefined, query: string): boolean {
  const q = normalizeSearchText(query);
  return !q || normalizeSearchText(haystack ?? '').includes(q);
}
