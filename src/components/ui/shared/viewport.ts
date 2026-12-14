/** Minimal horizontal box, compatible with `DOMRect`. */
export interface HorizontalBox {
  left: number;
  right: number;
}

/**
 * Horizontal offset (px) that keeps a floating panel inside the viewport,
 * leaving `padding` px of breathing room. Returns 0 when it already fits.
 */
export function horizontalShift(box: HorizontalBox, viewportWidth: number, padding = 12): number {
  if (box.right > viewportWidth - padding) return viewportWidth - padding - box.right;
  if (box.left < padding) return padding - box.left;
  return 0;
}

/** Resets, measures and nudges `panel` so it stays within the viewport horizontally. */
export function clampToViewport(panel: HTMLElement, padding = 12): void {
  panel.style.transform = '';
  const shift = horizontalShift(panel.getBoundingClientRect(), window.innerWidth, padding);
  if (shift !== 0) panel.style.transform = `translateX(${Math.round(shift)}px)`;
}
