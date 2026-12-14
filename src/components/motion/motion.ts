/** Binds the Motion component. */
export function initMotion(): void {
  (() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) return;

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        'main > section, main > article, main > .wrap > section, main > .wrap > article',
      ),
    );
    if (!targets.length) return;

    const pending: HTMLElement[] = [];
    for (const el of targets) {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.98) {
        el.setAttribute('data-reveal', 'pending');
        pending.push(el);
      }
    }
    if (!pending.length) return;

    const reveal = (el: HTMLElement) => el.setAttribute('data-reveal', 'shown');
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target as HTMLElement);
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 140px 0px' },
    );
    for (const el of pending) io.observe(el);
  })();
}
