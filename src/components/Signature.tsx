import { useId, type CSSProperties } from 'react';
import signature from '@/assets/brand/signature.json';

/**
 * "Fouad Barkaoui", signed as it scrolls into view. The ink is finished
 * lettering; a mask uncovers it along the pen's own path, stroke by stroke in
 * writing order, slowing in the curves like a hand does (see "Signature" in
 * index.css). The opening quote draws the same file (vite.config.ts).
 */
export function Signature(): JSX.Element {
  const id = `sign-${useId().replace(/:/g, '')}`;
  return (
    <svg className="signature" viewBox={signature.viewBox} data-reveal="sign" role="img" aria-label="Fouad Barkaoui">
      <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="720" height="190">
        {signature.pen.map((s) => (
          <path key={s.at} pathLength={1} d={s.d} style={{ '--at': `${s.at}s`, '--dur': `${s.dur}s`, '--pen': s.ease, '--start': s.start } as CSSProperties} />
        ))}
      </mask>
      <g mask={`url(#${id})`}>
        {signature.ink.map((d) => (
          <path key={d.slice(0, 16)} d={d} />
        ))}
      </g>
    </svg>
  );
}
