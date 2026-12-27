/** How long the opening quote holds the screen; matches --hold in index.css. */
export const QUOTE_MS = 4300;

/** A click, key, scroll or swipe during the opening quote goes straight to the page. */
export function skippableQuote(): void {
  const quote = document.querySelector('.quote');
  if (!quote || !document.documentElement.classList.contains('intro') || typeof document.getAnimations !== 'function') return;

  const events = ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const;
  const stop = (): void => events.forEach((e) => window.removeEventListener(e, skip));
  const skip = (): void => {
    stop();
    // The whole intro runs on one clock: move all of it to the quote's end.
    const at = quote.getAnimations()[0]?.currentTime;
    const left = typeof at === 'number' ? QUOTE_MS - at : 0;
    if (left <= 0) return;
    for (const a of document.getAnimations()) {
      if (a.timeline === document.timeline && typeof a.currentTime === 'number') a.currentTime += left;
    }
  };
  events.forEach((e) => window.addEventListener(e, skip, { passive: true }));
  window.setTimeout(stop, QUOTE_MS);
}
