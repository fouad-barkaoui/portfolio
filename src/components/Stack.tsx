import { ArrowUpRight, Braces, Database, Flame, HardDrive, Radar, ScanEye, SquareTerminal, type LucideIcon } from 'lucide-react';
import {
  siClaude,
  siClaudecode,
  siDocker,
  siElastic,
  siFastapi,
  siGit,
  siGithub,
  siJavascript,
  siKalilinux,
  siKibana,
  siLatex,
  siOllama,
  siOpensearch,
  siPostgresql,
  siPython,
  siReact,
  siSupabase,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
  siVite,
  type SimpleIcon,
} from 'simple-icons';
import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { builtWith, projects, stack, ui, type Project } from '@/content/content';
import { useLang } from '@/lib/i18n';
import { scrollToId } from '@/lib/scroll';
import { Note, SectionHead } from './primitives';
import { Sticker } from './Sticker';

/**
 * Official logo files dropped into src/assets/logos/<slug>.svg are picked up at
 * build time and win over everything else.
 */
const LOGO_FILES = import.meta.glob<string>('../assets/logos/*.{svg,png,webp}', { eager: true, query: '?url', import: 'default' });
const logoFor = (slug: string): string | undefined =>
  Object.entries(LOGO_FILES).find(([path]) => path.replace(/^.*\//, '').replace(/\.[a-z]+$/, '') === slug)?.[1];

/** Brand marks from Simple Icons (CC0), used as shipped. No entry: the chip shows text. */
const MARKS: Readonly<Record<string, SimpleIcon | undefined>> = {
  supabase: siSupabase,
  claude: siClaude,
  'claude-code': siClaudecode,
  vercel: siVercel,
  github: siGithub,
};

/** A brand's own colour, unless it is near black: those follow the theme's ink. */
function markColor(hex: string): string | undefined {
  const n = parseInt(hex, 16);
  const luma = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return luma < 48 ? undefined : `#${hex}`;
}

/** Brand marks from Simple Icons, one colour, by stack name. */
const KEY_MARKS: Readonly<Record<string, SimpleIcon | undefined>> = {
  'ELK Stack': siElastic,
  OpenSearch: siOpensearch,
  Kibana: siKibana,
  Python: siPython,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  React: siReact,
  Vite: siVite,
  'Tailwind CSS': siTailwindcss,
  'Three.js': siThreedotjs,
  FastAPI: siFastapi,
  Supabase: siSupabase,
  PostgreSQL: siPostgresql,
  'Kali Linux': siKalilinux,
  Docker: siDocker,
  Git: siGit,
  GitHub: siGithub,
  Vercel: siVercel,
  Ollama: siOllama,
  LaTeX: siLatex,
  Claude: siClaude,
};
/** Plain symbols for what has no brand mark (practices, or not in the set). */
const KEY_SYMBOLS: Readonly<Record<string, LucideIcon | undefined>> = {
  'Threat intel (CTI)': Radar,
  OSINT: ScanEye,
  Firecrawl: Flame,
  PowerShell: SquareTerminal,
  SQL: Database,
  'REST APIs': Braces,
  IndexedDB: HardDrive,
};

const KEYS = stack.flatMap((g) => g.items.map((it) => ({ ...it, group: g })));
const START = Math.max(0, KEYS.findIndex((k) => k.name === 'Python'));

function KeyIcon({ name }: { name: string }): JSX.Element {
  const mark = KEY_MARKS[name];
  const Symbol = KEY_SYMBOLS[name] ?? Braces;
  return mark ? (
    <svg className="key-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable="false">
      <path d={mark.path} />
    </svg>
  ) : (
    <Symbol className="key-icon" strokeWidth={1.9} aria-hidden />
  );
}

/**
 * The stack as a keyboard: one cap per technology, coloured by group. The
 * screen shows the pressed key (hover previews it) and the projects it runs
 * in; picking a project or a group leaves only its keys up.
 */
export function Stack(): JSX.Element {
  const { t } = useLang();
  const [pressed, setPressed] = useState(START);
  const [peek, setPeek] = useState<number | null>(null);
  const [filter, setFilter] = useState<string | null>(null);
  const board = useRef<HTMLUListElement>(null);

  const shown = KEYS[peek ?? pressed]!;
  const used = projects.filter((p) => shown.usedIn?.includes(p.id));
  const matches = (k: (typeof KEYS)[number]): boolean => filter === null || k.group.id === filter || Boolean(k.usedIn?.includes(filter as Project['id']));

  const pick = (id: string): void => {
    const next = filter === id ? null : id;
    setFilter(next);
    if (next === null) return;
    const first = KEYS.findIndex((k) => k.group.id === next || k.usedIn?.includes(next as Project['id']));
    if (first >= 0) setPressed(first);
  };

  // One tab stop for the whole board; the arrows move inside it.
  const onKeyDown = (e: KeyboardEvent<HTMLUListElement>): void => {
    const rtl = document.documentElement.dir === 'rtl' ? -1 : 1;
    const cols = board.current ? getComputedStyle(board.current).gridTemplateColumns.split(' ').length : 1;
    const step: Record<string, number> = { ArrowRight: rtl, ArrowLeft: -rtl, ArrowDown: cols, ArrowUp: -cols, Home: -pressed, End: KEYS.length - 1 - pressed };
    const by = step[e.key];
    if (by === undefined) return;
    e.preventDefault();
    const next = pressed + by;
    if (next < 0 || next >= KEYS.length) return;
    setPeek(null);
    setPressed(next);
    board.current?.querySelectorAll<HTMLButtonElement>('.key')[next]?.focus();
  };

  return (
    <section id="stack" className="section" aria-labelledby="stack-title">
      <SectionHead
        id="stack-title"
        note={ui.notes.tools}
        title={ui.section.stack}
        count={KEYS.length}
        sub={ui.section.stackSub}
        sticker={<Sticker name="pip-headphones" size={84} rot={-7} drift={-18} float />}
      />

      <div className="kb" data-reveal="up">
        <div className="kb-screen" data-group={shown.group.id}>
          <span className="kb-tile" aria-hidden>
            <KeyIcon name={shown.name} />
          </span>
          <div className="kb-read" aria-live="polite">
            <p className="kb-group">{t(shown.group.group)}</p>
            <p className="kb-name">{shown.label ? t(shown.label) : shown.name}</p>
          </div>
          <div className="kb-used">
            {used.length ? (
              <>
                <p>{t(ui.stack.runsIn)}</p>
                <ul>
                  {used.map((p) => (
                    <li key={p.id}>
                      <a
                        href="#work"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToId(`case-${p.id}`);
                        }}
                      >
                        {p.name}
                        <ArrowUpRight className="flip-rtl" size={15} strokeWidth={2.2} aria-hidden />
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p>{t(ui.stack.toolkit)}</p>
            )}
          </div>
        </div>

        <ul ref={board} className="kb-keys" onKeyDown={onKeyDown} onPointerLeave={() => setPeek(null)}>
          {KEYS.map((k, i) => (
            <li key={k.name}>
              <button
                type="button"
                className="key"
                data-group={k.group.id}
                data-down={i === pressed || undefined}
                data-off={!matches(k) || undefined}
                aria-pressed={i === pressed}
                tabIndex={i === pressed ? 0 : -1}
                onClick={() => {
                  setPeek(null);
                  setPressed(i);
                }}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') setPeek(i);
                }}
              >
                <KeyIcon name={k.name} />
                <span>{k.label ? t(k.label) : k.name}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="kb-filters">
          <div role="group" aria-label={t(ui.stack.byProject)}>
            <span>{t(ui.stack.byProject)}</span>
            {projects.map((p) => (
              <button key={p.id} type="button" className="kb-filter" aria-pressed={filter === p.id} onClick={() => pick(p.id)}>
                {p.name}
              </button>
            ))}
          </div>
          <div role="group" aria-label={t(ui.stack.byGroup)}>
            <span>{t(ui.stack.byGroup)}</span>
            {stack.map((g) => (
              <button key={g.id} type="button" className="kb-filter" data-group={g.id} aria-pressed={filter === g.id} onClick={() => pick(g.id)}>
                <i aria-hidden />
                {t(g.group)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function BuiltWith(): JSX.Element {
  const { t } = useLang();
  return (
    <section className="built" aria-labelledby="built-title">
      <Note>{t(ui.notes.thanks)}</Note>
      <h2 id="built-title" className="built-title" data-reveal="up">
        {t(ui.section.builtWith)}
      </h2>
      <p className="built-sub" data-reveal="up" style={{ '--k': 1 } as CSSProperties}>
        {t(ui.section.builtWithSub)}
      </p>
      <div className="built-pill" data-reveal="up" style={{ '--k': 2 } as CSSProperties}>
        <ul className="built-row" dir="ltr">
          <li className="built-chip is-blank" aria-hidden />
          {builtWith.map((b) => {
            const logo = logoFor(b.slug);
            const mark = MARKS[b.slug];
            return (
              <li key={b.slug} className="built-chip" data-name={b.name}>
                <a href={b.url} target="_blank" rel="noopener noreferrer" className="built-mark" aria-label={b.name}>
                  {logo ? (
                    <img src={logo} alt="" loading="lazy" />
                  ) : mark ? (
                    <svg viewBox="0 0 24 24" fill="currentColor" style={{ color: markColor(mark.hex) }} aria-hidden>
                      <path d={mark.path} />
                    </svg>
                  ) : (
                    <span className="built-text mono">{b.short ?? b.name}</span>
                  )}
                </a>
              </li>
            );
          })}
          <li className="built-chip is-blank" aria-hidden />
        </ul>
      </div>
      <a
        className="btn btn-sm built-cta"
        href="#work"
        data-reveal="up"
        style={{ '--k': 3 } as CSSProperties}
        onClick={(e) => {
          e.preventDefault();
          scrollToId('work');
        }}
      >
        {t(ui.seeWork)}
        <ArrowUpRight className="flip-rtl" size={16} strokeWidth={2} aria-hidden />
      </a>
    </section>
  );
}
