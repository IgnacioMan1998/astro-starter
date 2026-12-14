/** Binds every `CopyButton` instance on the page. Astro bundles and runs this module once per page. */
export function initCopyButton(): void {
  document.querySelectorAll('[data-ui-copy]').forEach((root) => {
    if (root.getAttribute('data-ui-bound') === 'true') return;
    root.setAttribute('data-ui-bound', 'true');
    const btn = root.querySelector('[data-ui-copy-btn]') as HTMLButtonElement | null;
    const textEl = root.querySelector('[data-ui-copy-text]') as HTMLElement | null;
    const statusEl = root.querySelector('[data-ui-copy-status]') as HTMLElement | null;
    if (!btn || !textEl || !statusEl) return;

    btn.addEventListener('click', async () => {
      const value = root.getAttribute('data-copy-text') ?? '';
      const baseLabel = root.getAttribute('data-copy-label') ?? 'Copy';
      const copied = root.getAttribute('data-copied-label') ?? 'Copied';
      try {
        await navigator.clipboard.writeText(value);
        textEl.textContent = copied;
        statusEl.textContent = copied;
        window.setTimeout(() => {
          textEl.textContent = baseLabel;
          statusEl.textContent = '';
        }, 1800);
      } catch {
        statusEl.textContent = 'Copy unavailable';
      }
    });
  });
}
