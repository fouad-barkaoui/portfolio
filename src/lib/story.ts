/** Opens the "My story" book from anywhere; it unrolls from the pressed button. */
export function openStory(from?: Element | null): void {
  const r = from?.getBoundingClientRect();
  window.dispatchEvent(new CustomEvent('fb:story', { detail: r && r.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null }));
}
