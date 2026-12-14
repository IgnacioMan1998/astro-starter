import { matchesSearch } from './lib/text';

/** Filters the guide list in the wiki sidebar as the reader types. */
export function initWikiSidebarSearch(): void {
  const input = document.querySelector<HTMLInputElement>('#wiki-side-search');
  const items = [...document.querySelectorAll<HTMLElement>('[data-side-item]')];
  input?.addEventListener('input', () => {
    for (const item of items) {
      item.style.display = matchesSearch(item.dataset.sideItem, input.value) ? '' : 'none';
    }
  });
}

/** Text search plus category chips on the wiki index. */
export function initWikiIndexFilter(): void {
  const input = document.querySelector<HTMLInputElement>('#wiki-filter');
  const cards = [...document.querySelectorAll<HTMLElement>('#wiki-grid .wiki-card')];
  const chips = [...document.querySelectorAll<HTMLElement>('.wiki-chip')];
  let activeCategory = 'all';

  const filter = () => {
    for (const card of cards) {
      const inCategory = activeCategory === 'all' || card.dataset.cat === activeCategory;
      card.style.display =
        inCategory && matchesSearch(card.dataset.search, input?.value ?? '') ? '' : 'none';
    }
  };

  input?.addEventListener('input', filter);
  for (const chip of chips) {
    chip.addEventListener('click', () => {
      for (const other of chips) other.classList.remove('active');
      chip.classList.add('active');
      activeCategory = chip.dataset.wikiCat ?? 'all';
      filter();
    });
  }
}
