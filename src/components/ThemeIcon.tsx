import type { Theme } from '@/lib/theme';

const RAYS = Array.from({ length: 8 }, (_, k) => k * 45);

/** One drawing, two states: a bite turns the sun into a moon as its rays pull in. */
export function ThemeIcon({ shows }: { shows: 'sun' | 'moon' }): JSX.Element {
  return (
    <svg className="theme-icon" data-shows={shows} viewBox="0 0 24 24" width="18" height="18" aria-hidden>
      <mask id="theme-bite" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <rect width="24" height="24" fill="#fff" />
        <circle className="theme-bite" cx="16.6" cy="7.8" r="7.6" fill="#000" />
      </mask>
      <g mask="url(#theme-bite)">
        <circle className="theme-core" cx="12" cy="12" r="4.6" />
      </g>
      <g className="theme-rays">
        {RAYS.map((a) => (
          <path key={a} d="M12 1.8v2.6" transform={`rotate(${a} 12 12)`} />
        ))}
      </g>
    </svg>
  );
}

/** The icon names the theme a press leads to. */
export const iconFor = (theme: Theme): 'sun' | 'moon' => (theme === 'dark' ? 'sun' : 'moon');
