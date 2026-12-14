/** Binds every `Tabs` instance on the page. Astro bundles and runs this module once per page. */
export function initTabs(): void {
  document.querySelectorAll('[data-ui-tabs]').forEach((root) => {
    if (root.getAttribute('data-ui-bound') === 'true') return;
    root.setAttribute('data-ui-bound', 'true');
    const tabs = Array.from(root.querySelectorAll('[data-ui-tab]')) as HTMLButtonElement[];
    const panels = Array.from(root.querySelectorAll('[data-ui-tabpanel]')) as HTMLElement[];
    if (!tabs.length) return;

    const activate = (index: number, focusTab = false) => {
      tabs.forEach((tab, i) => {
        const selected = i === index;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        if (panels[i]) panels[i].hidden = !selected;
      });
      if (focusTab) tabs[index]?.focus();
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(index));
      tab.addEventListener('keydown', (e) => {
        const event = e as KeyboardEvent;
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          activate((index + 1) % tabs.length, true);
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          activate((index - 1 + tabs.length) % tabs.length, true);
        } else if (event.key === 'Home') {
          event.preventDefault();
          activate(0, true);
        } else if (event.key === 'End') {
          event.preventDefault();
          activate(tabs.length - 1, true);
        }
      });
    });
  });
}
