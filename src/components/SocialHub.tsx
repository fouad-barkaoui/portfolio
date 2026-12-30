import { ArrowUpRight, FileText, LockKeyhole, Mail } from 'lucide-react';
import { useEffect, useRef, type CSSProperties, type PointerEvent } from 'react';
import { identity, socials, ui, type Social } from '@/content/content';
import { useLang } from '@/lib/i18n';
import { finePointer, prefersReducedMotion } from '@/lib/motion';
import { Avatar } from './Avatar';
import { BrandIcon, isBrand } from './BrandIcons';
import { Status } from './primitives';

/* ── The scenes ─────────────────────────────────────────────────────────
   One small drawing per tile. They are pictures, not data: the GitHub grid
   spells a name, it does not claim a contribution history.               */

const CELL = 14;
const COLS = 32;
const ROWS = 9;
const GLYPHS: Record<string, readonly string[]> = {
  F: ['1111', '1000', '1110', '1000', '1000'],
  O: ['0110', '1001', '1001', '1001', '0110'],
  U: ['1001', '1001', '1001', '1001', '0110'],
  A: ['0110', '1001', '1111', '1001', '1001'],
  D: ['1110', '1001', '1001', '1001', '1110'],
};
/** Cells of the grid: 0 empty, 1 faint texture, 2 part of the name. */
const GRID: readonly number[] = (() => {
  const cells = Array.from<unknown, number>({ length: COLS * ROWS }, (_, i) => ((i * 7919 + ((i * i) % 31) * 13) % 11 < 2 ? 1 : 0));
  [...'FOUAD'].forEach((ch, n) =>
    GLYPHS[ch]!.forEach((row, y) =>
      [...row].forEach((bit, x) => {
        const at = (y + 2) * COLS + 4 + n * 5 + x;
        cells[at] = bit === '1' ? 2 : 0;
      }),
    ),
  );
  return cells;
})();

function GithubScene(): JSX.Element {
  return (
    <svg className="hub-grid" viewBox={`0 0 ${COLS * CELL} ${ROWS * CELL}`} preserveAspectRatio="xMidYMid slice">
      {GRID.map((v, i) => {
        const x = i % COLS;
        const y = Math.floor(i / COLS);
        return <rect key={i} x={x * CELL + 1.5} y={y * CELL + 1.5} width="11" height="11" rx="2.6" data-v={v || undefined} style={{ '--c': x + y } as CSSProperties} />;
      })}
    </svg>
  );
}

const NODES = [
  [100, 62], [36, 28], [22, 86], [66, 112], [142, 108], [178, 70], [126, 18], [84, 12], [196, 112], [6, 52],
] as const;
const LINKS = [
  [0, 1], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7], [1, 9], [1, 7], [2, 3], [2, 9], [4, 8], [5, 8], [5, 6], [0, 2],
] as const;

function LinkedinScene(): JSX.Element {
  return (
    <svg className="hub-net" viewBox="0 0 202 124" preserveAspectRatio="xMidYMid slice">
      {LINKS.map(([a, b], k) => {
        const d = `M${NODES[a][0]} ${NODES[a][1]}L${NODES[b][0]} ${NODES[b][1]}`;
        return (
          <g key={k} style={{ '--c': k } as CSSProperties}>
            <path className="hub-wire" d={d} pathLength={1} />
            <path className="hub-pulse" d={d} pathLength={1} />
          </g>
        );
      })}
      {NODES.map(([x, y], k) => (
        <circle key={k} cx={x} cy={y} r={k === 0 ? 10 : k % 3 === 0 ? 5.5 : 4} data-me={k === 0 || undefined} style={{ '--c': k } as CSSProperties} />
      ))}
    </svg>
  );
}

function InstagramScene(): JSX.Element {
  return (
    <span className="hub-ring">
      <svg viewBox="0 0 100 100">
        <defs>
          <linearGradient id="hub-insta" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#fdc04a" />
            <stop offset="0.45" stopColor="#fd4949" />
            <stop offset="0.7" stopColor="#d6249f" />
            <stop offset="1" stopColor="#7a4bf0" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="46" pathLength={100} />
      </svg>
      <Avatar size={76} />
    </span>
  );
}

const LINES = [62, 0, 100, 88, 94, 0, 46, 100, 72] as const;

function ResumeScene(): JSX.Element {
  return (
    <span className="hub-paper">
      <span className="hub-paper-head" />
      {LINES.map((w, k) => (
        <span key={k} className="hub-bar" style={{ '--w': `${w}%`, '--c': k } as CSSProperties} />
      ))}
      <span className="hub-scan" />
      <span className="hub-lock">
        <LockKeyhole size={17} strokeWidth={2.2} />
      </span>
    </span>
  );
}

const SCENES: Record<Social['id'], () => JSX.Element> = {
  github: GithubScene,
  linkedin: LinkedinScene,
  instagram: InstagramScene,
  resume: ResumeScene,
};

/* ── Tiles ──────────────────────────────────────────────────────────── */

function Tile({ s }: { s: Social }): JSX.Element {
  const { t } = useLang();
  const Scene = SCENES[s.id];
  const noteId = s.note ? `social-note-${s.id}` : undefined;
  // Nothing to open yet: asking for it is the useful thing to do instead.
  const href = s.url ?? `mailto:${identity.email}?subject=${encodeURIComponent(ui.resumeSubject)}`;
  const outside = s.url ? { target: '_blank', rel: 'noopener noreferrer me' } : {};
  return (
    <a className="hub-tile" data-id={s.id} href={href} {...outside} aria-describedby={noteId}>
      <span className="hub-art" aria-hidden>
        <Scene />
      </span>
      <span className="hub-go" aria-hidden>
        {s.url ? <ArrowUpRight className="flip-rtl" size={17} strokeWidth={2} /> : <Mail size={16} strokeWidth={2} />}
      </span>
      <span className="hub-foot">
        <span className="hub-mark" data-brand={isBrand(s.id) ? s.id : undefined} aria-hidden>
          {isBrand(s.id) ? <BrandIcon id={s.id} size={18} /> : <FileText size={18} strokeWidth={1.9} />}
        </span>
        <span className="hub-text">
          <span className="hub-name">
            {t(s.name)}
            {s.status ? <Status>{t(ui.status[s.status])}</Status> : null}
          </span>
          <span className="hub-handle" dir="auto">
            {t(s.handle)}
          </span>
          {s.note ? (
            <span id={noteId} className="hub-note">
              {t(s.note)}
            </span>
          ) : null}
        </span>
      </span>
    </a>
  );
}

/** Reading order puts what people can open first and the resume last. */
const ORDER: readonly Social['id'][] = ['github', 'linkedin', 'instagram', 'resume'];

/**
 * The social links as a wall of living tiles. One light follows the pointer
 * across the whole wall, so the edges of neighbouring tiles catch it too; the
 * tile under it leans toward the pointer and its scene wakes up. Scenes only
 * move while they are on screen, and hold still with reduced motion.
 */
export function SocialHub(): JSX.Element {
  const wall = useRef<HTMLUListElement>(null);
  const frame = useRef(0);

  useEffect(() => {
    const el = wall.current;
    if (!el || prefersReducedMotion()) return;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.target.toggleAttribute('data-live', e.isIntersecting)), { threshold: 0.35 });
    el.querySelectorAll('.hub-tile').forEach((n) => io.observe(n));
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const light = (e: PointerEvent<HTMLUListElement>): void => {
    if (e.pointerType !== 'mouse' || !finePointer()) return;
    const { clientX, clientY } = e;
    const still = prefersReducedMotion();
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      wall.current?.querySelectorAll<HTMLElement>('.hub-cell').forEach((cell) => {
        // The cell never tilts, so measuring it is steady.
        const r = cell.getBoundingClientRect();
        const x = clientX - r.left;
        const y = clientY - r.top;
        cell.style.setProperty('--mx', `${x.toFixed(0)}px`);
        cell.style.setProperty('--my', `${y.toFixed(0)}px`);
        const inside = !still && x > 0 && y > 0 && x < r.width && y < r.height;
        const px = inside ? x / r.width - 0.5 : 0;
        const py = inside ? y / r.height - 0.5 : 0;
        cell.style.setProperty('--px', px.toFixed(3));
        cell.style.setProperty('--py', py.toFixed(3));
        if (!inside || cell.dataset.id !== 'github') return;
        // Squares near the pointer light up, then cool down on their own.
        const svg = cell.querySelector<SVGSVGElement>('.hub-grid');
        const m = svg?.getScreenCTM()?.inverse();
        if (!svg || !m) return;
        const p = new DOMPoint(clientX, clientY).matrixTransform(m);
        const cx = Math.floor(p.x / CELL);
        const cy = Math.floor(p.y / CELL);
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++) {
            if (dx && dy) continue;
            const gx = cx + dx;
            const gy = cy + dy;
            if (gx < 0 || gy < 0 || gx >= COLS || gy >= ROWS) continue;
            const rect = svg.children[gy * COLS + gx];
            rect?.setAttribute('data-hot', '');
            window.setTimeout(() => rect?.removeAttribute('data-hot'), 140);
          }
      });
    });
  };

  const rest = (): void => {
    cancelAnimationFrame(frame.current);
    wall.current?.querySelectorAll<HTMLElement>('.hub-cell').forEach((cell) => {
      cell.style.setProperty('--px', '0');
      cell.style.setProperty('--py', '0');
    });
  };

  return (
    <ul ref={wall} className="hub" onPointerMove={light} onPointerLeave={rest}>
      {ORDER.map((id, k) => {
        const s = socials.find((x) => x.id === id)!;
        return (
          <li key={id} className="hub-cell" data-id={id} data-reveal="up" style={{ '--k': k } as CSSProperties}>
            <Tile s={s} />
          </li>
        );
      })}
    </ul>
  );
}
