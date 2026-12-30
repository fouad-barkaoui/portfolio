import { drawBoard } from './board';

/** When the camera is back inside the chip; matches --land in index.css. */
export const OPENING_MS = 4500;

/**
 * The opening (static HTML in index.html, timed in CSS): the signature is
 * signed while the count runs to 100%, the camera pulls back to show that the
 * screen was a chip on a board, then dives into it and lands on the page.
 * This draws the board and lets a click, key, scroll or swipe skip it all.
 */
export function startOpening(): void {
  const opening = document.querySelector<HTMLElement>('.opening');
  const die = opening?.querySelector<HTMLElement>('.opening-die');
  if (!opening || !die || !document.documentElement.classList.contains('intro') || typeof document.getAnimations !== 'function') return;

  // CSS owns the clock; the board only follows it, so skipping moves both.
  const clock = opening.getAnimations()[0];
  const now = (): number => (typeof clock?.currentTime === 'number' ? clock.currentTime : OPENING_MS);
  drawBoard(opening, die, now, OPENING_MS);

  const events = ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const;
  const stop = (): void => events.forEach((e) => window.removeEventListener(e, skip));
  const skip = (): void => {
    stop();
    const left = OPENING_MS - now();
    if (left <= 0) return;
    for (const a of document.getAnimations()) {
      if (a.timeline === document.timeline && typeof a.currentTime === 'number') a.currentTime += left;
    }
  };
  events.forEach((e) => window.addEventListener(e, skip, { passive: true }));
  window.setTimeout(stop, OPENING_MS);
}
