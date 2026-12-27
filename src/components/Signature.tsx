import signature from '@/assets/brand/signature.json';

/**
 * Fouad's signature, signed as it scrolls into view. The strokes run along the
 * pen's own path in writing order; the timing slows in the curves like a hand
 * does (see "Signature" in index.css). The opening quote draws the same file.
 */
export function Signature(): JSX.Element {
  return (
    <svg className="signature" viewBox={signature.viewBox} data-reveal="sign" aria-hidden focusable="false">
      {signature.strokes.map((d) => (
        <path key={d.slice(0, 12)} pathLength={1} d={d} />
      ))}
    </svg>
  );
}
