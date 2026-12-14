import { matchesSearch } from './lib/text';

/** Search, category filter and client-side pagination for the blog index. */
export function initBlogFilters(): void {
  const form = document.querySelector<HTMLFormElement>('#blog-filter-form');
  const grid = document.querySelector<HTMLElement>('#blog-grid');
  const cards = [...document.querySelectorAll<HTMLElement>('.blog-card')];
  const status = document.querySelector<HTMLElement>('#blog-status');
  const empty = document.querySelector<HTMLElement>('#blog-empty');
  const pager = document.querySelector<HTMLElement>('#blog-pagination');
  if (!form) return;

  const perPage = Number(grid?.dataset.perPage ?? 6);
  let page = 1;

  const renderPager = (totalPages: number) => {
    if (!pager) return;
    pager.replaceChildren();
    if (totalPages <= 1) return;
    for (let i = 1; i <= totalPages; i++) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = String(i);
      if (i === page) button.setAttribute('aria-current', 'page');
      button.addEventListener('click', () => {
        page = i;
        render();
      });
      pager.appendChild(button);
    }
  };

  const render = (): void => {
    const data = new FormData(form);
    const query = String(data.get('q') ?? '');
    const category = String(data.get('cat') ?? '');
    const matched = cards.filter(
      (card) =>
        matchesSearch(card.dataset.search, query) && (!category || card.dataset.cat === category),
    );
    const totalPages = Math.max(1, Math.ceil(matched.length / perPage));
    if (page > totalPages) page = 1;
    const start = (page - 1) * perPage;
    const visible = new Set(matched.slice(start, start + perPage));

    for (const card of cards) card.hidden = !visible.has(card);
    if (empty) empty.hidden = matched.length > 0;
    if (status) {
      status.textContent = matched.length
        ? `Showing ${visible.size} of ${matched.length} articles (page ${page} of ${totalPages})`
        : 'No matching articles.';
    }
    renderPager(totalPages);
  };

  form.addEventListener('input', () => {
    page = 1;
    render();
  });
  form.addEventListener('submit', (event) => event.preventDefault());
  form.addEventListener('reset', () => {
    page = 1;
    setTimeout(render, 0);
  });
  render();
}

/** "Copy article link" button on blog posts. */
export function initCopyPostLink(): void {
  const button = document.querySelector<HTMLButtonElement>('#copy-post-url');
  button?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      button.textContent = 'Link copied';
      setTimeout(() => {
        button.textContent = 'Copy article link';
      }, 2000);
    } catch {
      // Clipboard access can be denied (permissions, insecure context); keep the label as is.
    }
  });
}
