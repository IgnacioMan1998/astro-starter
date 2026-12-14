import { matchesSearch } from './lib/text';

/** Toast trigger and client-side validation demos in the UI Kit "Interactive" section. */
export function initUiKitDemos(): void {
  const toastButton = document.getElementById('uikit-toast-btn');
  const toastHost = document.getElementById('uikit-toast-live');
  toastButton?.addEventListener('click', () => {
    if (!toastHost) return;
    const toast = document.createElement('div');
    toast.className = 'uikit-toast-pop';
    toast.textContent = 'Toast triggered: Changes saved locally (demo).';
    toastHost.replaceChildren(toast);
  });

  const form = document.querySelector<HTMLFormElement>('#uikit-validation-form');
  const message = document.getElementById('uikit-validation-msg');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.querySelector<HTMLInputElement>('#kit-name')?.value.trim() ?? '';
    const email = document.querySelector<HTMLInputElement>('#kit-email')?.value.trim() ?? '';
    const valid = Boolean(name) && email.includes('@');
    if (!message) return;
    message.dataset.state = valid ? 'success' : 'error';
    message.textContent = valid
      ? 'Validation passed: Inputs are valid (demo only, no network request sent).'
      : 'Validation error: Please enter a valid name and email address.';
  });
}

/** Live text search and category filter for the component catalog. */
export function initUiKitCatalog(): void {
  const form = document.querySelector<HTMLFormElement>('#uikit-search-form');
  const items = [...document.querySelectorAll<HTMLElement>('.uikit-item')];
  const count = document.querySelector<HTMLElement>('#uikit-count');
  if (!form) return;

  const run = () => {
    const data = new FormData(form);
    const query = String(data.get('q') ?? '');
    const category = String(data.get('cat') ?? '');
    let visible = 0;
    for (const item of items) {
      const match =
        matchesSearch(item.dataset.search, query) && (!category || item.dataset.cat === category);
      item.hidden = !match;
      if (match) visible++;
    }
    if (count) {
      count.textContent = visible
        ? `${visible} components available`
        : 'No matching components found.';
    }
  };

  form.addEventListener('input', run);
  form.addEventListener('submit', (event) => event.preventDefault());
  form.addEventListener('reset', () => setTimeout(run, 0));
}
