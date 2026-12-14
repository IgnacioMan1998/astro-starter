/** Binds every `Modal` instance on the page. Astro bundles and runs this module once per page. */
export function initModal(): void {
  const syncBodyScrollLock = () => {
    const anyOpen = document.querySelector('dialog[open]');
    document.documentElement.style.overflow = anyOpen ? 'hidden' : '';
  };

  document.querySelectorAll('dialog[data-ui-modal]').forEach((node) => {
    const dialog = node as HTMLDialogElement;
    if (dialog.getAttribute('data-ui-bound') === 'true') return;
    dialog.setAttribute('data-ui-bound', 'true');

    let lastTrigger: HTMLElement | null = null;
    const openModal = (trigger?: HTMLElement | null) => {
      lastTrigger = trigger ?? (document.activeElement as HTMLElement | null);
      if (!dialog.open) {
        dialog.showModal();
        syncBodyScrollLock();
      }
    };
    const closeModal = () => {
      if (dialog.open) dialog.close();
    };

    dialog.addEventListener('close', () => {
      syncBodyScrollLock();
      lastTrigger?.focus();
    });

    const customSelector = dialog.getAttribute('data-trigger-selector');
    const selectors = [`[data-open-modal="${dialog.id}"]`];
    if (customSelector) selectors.push(customSelector);

    document.querySelectorAll(selectors.join(',')).forEach((trigger) => {
      trigger.addEventListener('click', () => openModal(trigger as HTMLElement));
    });

    dialog.addEventListener('click', (e) => {
      const target = e.target as HTMLElement | null;
      if (target === dialog || target?.closest('[data-ui-modal-close]')) {
        closeModal();
      }
    });
  });
}
