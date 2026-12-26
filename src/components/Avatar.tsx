import { useId } from 'react';

/**
 * Fouad as an emoji: a flat drawing after his portrait (short curls, dark
 * suit, the red wall), the site's logo in the header and footer. The head
 * pops out of the disc, and he winks on hover (see .avatar in index.css).
 */
export function Avatar({ size = 38 }: { size?: number }): JSX.Element {
  // Several can be on the page at once, so each needs its own clip id.
  const clip = `avatar-${useId().replace(/:/g, '')}`;
  return (
    <svg className="avatar" viewBox="0 0 100 100" width={size} height={size} aria-hidden focusable="false">
      <defs>
        <clipPath id={clip}>
          <path d="M0 0H100V54A46 46 0 0 1 4 54H0Z" />
          <path d="M4 54a46 46 0 0 0 92 0Z" />
        </clipPath>
      </defs>
      <circle cx="50" cy="54" r="46" fill="#c2202b" />
      <g clipPath={`url(#${clip})`}>
        {/* Suit and shirt */}
        <path d="M8 104c1-17 12-23 28-26h28c16 3 27 9 28 26Z" fill="#23222b" />
        <path d="M38 74h24l4 6-16 22-16-22Z" fill="#0d0d12" />
        <path d="m36 77-6 5 14 20h6Zm28 0 6 5-14 20h-6Z" fill="#3a3945" />
        <path d="M40 66h20v9c0 5-5 9-10 9s-10-4-10-9Z" fill="#b8743f" />
        <g className="avatar-head">
          <circle cx="22.5" cy="49" r="7" fill="#c98148" />
          <circle cx="77.5" cy="49" r="7" fill="#dc9658" />
          <path d="M24 34c0-16 11-24 26-24s26 8 26 24v14c0 17-13 28-26 28S24 65 24 48Z" fill="#e5a164" />
          {/* Curls */}
          <path
            d="M22 42c-5-4-6-11-3-15-2-6 2-12 7-13 1-6 8-9 13-7 4-5 12-5 16-1 6-3 13 0 14 6 6 1 10 7 8 13 4 5 2 13-3 17-1-6-2-11-6-14-10 1-26 1-36 0-5 3-8 8-10 14Z"
            fill="#43302f"
          />
          <path d="M31 37.5q6-4 13-1M56 36.5q7-3 13 1" fill="none" stroke="#1b1417" strokeWidth="3.6" strokeLinecap="round" />
          <ellipse cx="38" cy="47" rx="4" ry="5" fill="#1b1417" />
          <ellipse className="avatar-wink" cx="62" cy="47" rx="4" ry="5" fill="#1b1417" />
          <circle cx="39.5" cy="45" r="1.4" fill="#fff" />
          <circle className="avatar-wink" cx="63.5" cy="45" r="1.4" fill="#fff" />
          <path d="M47.5 54q2.5 2 5 0" fill="none" stroke="#b8743f" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M39.5 61q11 8.5 21 0" fill="none" stroke="#7d3426" strokeWidth="3.6" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}
