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
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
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
const TOOL_MARKS: Readonly<Record<string, SimpleIcon | undefined>> = {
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
const TOOL_SYMBOLS: Readonly<Record<string, LucideIcon | undefined>> = {
  'Threat intel (CTI)': Radar,
  OSINT: ScanEye,
  Firecrawl: Flame,
  PowerShell: SquareTerminal,
  SQL: Database,
  'REST APIs': Braces,
  IndexedDB: HardDrive,
};

type Pick = { kind: 'tool' | 'project'; id: string };
interface Wire {
  tool: string;
  project: string;
  d: string;
}

const TOOLS = stack.flatMap((g) => g.items);
const START: Pick = { kind: 'project', id: projects[0]!.id };
/** Space between the vertical lanes, one lane per project. */
const LANE = 9;

function ToolIcon({ name }: { name: string }): JSX.Element {
  const mark = TOOL_MARKS[name];
  const Symbol = TOOL_SYMBOLS[name] ?? Braces;
  return mark ? (
    <svg className="tool-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable="false">
      <path d={mark.path} />
    </svg>
  ) : (
    <Symbol className="tool-icon" strokeWidth={2} aria-hidden />
  );
}

/** A path through the points with its corners cut at 45°, like a board trace. */
function trace(points: readonly (readonly [number, number])[], cut = 6): string {
  let d = `M${points[0]![0]} ${points[0]![1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [ax, ay] = points[i - 1]!;
    const [x, y] = points[i]!;
    const [bx, by] = points[i + 1]!;
    const before = Math.min(cut, Math.hypot(x - ax, y - ay) / 2);
    const after = Math.min(cut, Math.hypot(bx - x, by - y) / 2);
    d += `L${x - Math.sign(x - ax) * before} ${y - Math.sign(y - ay) * before}L${x + Math.sign(bx - x) * after} ${y + Math.sign(by - y) * after}`;
  }
  const end = points[points.length - 1]!;
  return `${d}L${end[0]} ${end[1]}`;
}

/**
 * Routes every tool to its projects: down into the gap under the tool's row,
 * along it to the project's own lane, then across to the project. Offsets, not
 * client rects, so the sheet's scroll scaling doesn't skew them.
 */
function routeWires(map: HTMLElement): Wire[] {
  const first = map.querySelector<HTMLElement>('.wire-projects');
  const tools = map.querySelector<HTMLElement>('.wire-tools');
  // Stacked on small screens: no room for wires, the lit chips say it.
  if (!first || !tools || first.offsetTop !== tools.offsetTop) return [];
  const rtl = first.offsetLeft < tools.offsetLeft;
  const edge = rtl ? first.offsetLeft + first.offsetWidth : first.offsetLeft;
  const away = rtl ? 1 : -1;

  return projects.flatMap((p, lane) => {
    const row = map.querySelector<HTMLElement>(`[data-project="${p.id}"]`);
    if (!row) return [];
    const y = row.offsetTop + row.offsetHeight / 2;
    const x = edge + away * (16 + lane * LANE);
    return TOOLS.filter((k) => k.usedIn?.includes(p.id)).flatMap((k) => {
      const chip = map.querySelector<HTMLElement>(`[data-tool="${k.name}"]`);
      if (!chip) return [];
      const cx = chip.offsetLeft + chip.offsetWidth / 2;
      const bottom = chip.offsetTop + chip.offsetHeight;
      const gap = bottom + 6;
      return { tool: k.name, project: p.id, d: trace([[cx, bottom], [cx, gap], [x, gap], [x, y], [edge, y]]) };
    });
  });
}

/**
 * The stack as a wiring map: tools on one side, projects on the other, and a
 * trace for every place a tool is really used. Hover previews, a click pins.
 */
export function Stack(): JSX.Element {
  const { t, lang } = useLang();
  const [pinned, setPinned] = useState<Pick>(START);
  const [peek, setPeek] = useState<Pick | null>(null);
  const [wires, setWires] = useState<Wire[]>([]);
  const map = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = map.current;
    if (!el) return;
    const measure = (): void => setWires(routeWires(el));
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    // Late fonts change chip widths without always changing the map's size.
    void document.fonts?.ready.then(measure);
    return () => watch.disconnect();
  }, [lang]);

  const on = peek ?? pinned;
  const linked = (tool: (typeof TOOLS)[number], project: string): boolean => Boolean(tool.usedIn?.includes(project as Project['id']));
  const toolOn = (k: (typeof TOOLS)[number]): boolean => (on.kind === 'tool' ? on.id === k.name : linked(k, on.id));
  const shown = TOOLS.find((k) => on.kind === 'tool' && k.name === on.id);
  const projectOn = (id: string): boolean => (shown ? linked(shown, id) : on.id === id);
  const lit = wires.filter((w) => (on.kind === 'tool' ? w.tool : w.project) === on.id);

  const label = (k: (typeof TOOLS)[number]): string => (k.label ? t(k.label) : k.name);
  const title = shown ? label(shown) : (projects.find((p) => p.id === on.id)?.name ?? '');
  const ends = shown ? projects.filter((p) => linked(shown, p.id)).map((p) => p.name) : TOOLS.filter((k) => linked(k, on.id)).map(label);

  const hover = (pick: Pick) => (e: PointerEvent<HTMLElement>): void => {
    if (e.pointerType === 'mouse') setPeek(pick);
  };
  const pin = (pick: Pick) => (): void => {
    setPeek(null);
    setPinned(pick);
  };

  // One tab stop for all the tools; the arrows move between them.
  const current = Math.max(0, TOOLS.findIndex((k) => pinned.kind === 'tool' && k.name === pinned.id));
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>): void => {
    const ahead = document.documentElement.dir === 'rtl' ? -1 : 1;
    const step: Record<string, number> = { ArrowRight: ahead, ArrowLeft: -ahead, ArrowDown: 1, ArrowUp: -1, Home: -current, End: TOOLS.length - 1 - current };
    const next = TOOLS[current + (step[e.key] ?? NaN)];
    if (!next) return;
    e.preventDefault();
    pin({ kind: 'tool', id: next.name })();
    map.current?.querySelector<HTMLButtonElement>(`[data-tool="${next.name}"]`)?.focus();
  };

  return (
    <section id="stack" className="section" aria-labelledby="stack-title">
      <SectionHead
        id="stack-title"
        note={ui.notes.tools}
        title={ui.section.stack}
        count={TOOLS.length}
        sub={ui.section.stackSub}
        sticker={<Sticker name="layers" size={112} rot={0} drift={-18} float />}
      />

      <div className="wire" data-reveal="up">
        <div ref={map} className="wire-map" onPointerLeave={() => setPeek(null)}>
          <svg className="wire-lines" aria-hidden focusable="false">
            {wires.map((w) => (
              <path key={`${w.tool}-${w.project}`} d={w.d} />
            ))}
            {lit.map((w) => (
              <g key={`${on.id}-${w.tool}-${w.project}`}>
                <path className="is-lit" pathLength={1} d={w.d} />
                <path className="is-data" pathLength={1} d={w.d} />
              </g>
            ))}
          </svg>

          <div className="wire-tools" onKeyDown={onKeyDown}>
            {stack.map((g) => (
              <div key={g.id} className="wire-group" role="group" aria-label={t(g.group)}>
                <p aria-hidden>{t(g.group)}</p>
                <div>
                  {g.items.map((k) => (
                    <button
                      key={k.name}
                      type="button"
                      className="tool"
                      data-tool={k.name}
                      data-on={toolOn(k) || undefined}
                      aria-pressed={pinned.kind === 'tool' && pinned.id === k.name}
                      tabIndex={TOOLS[current] === k ? 0 : -1}
                      onClick={pin({ kind: 'tool', id: k.name })}
                      onPointerEnter={hover({ kind: 'tool', id: k.name })}
                    >
                      <ToolIcon name={k.name} />
                      {label(k)}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <ul className="wire-projects">
            {projects.map((p) => (
              <li key={p.id} data-project={p.id} data-on={projectOn(p.id) || undefined} onPointerEnter={hover({ kind: 'project', id: p.id })}>
                <button type="button" aria-pressed={pinned.kind === 'project' && pinned.id === p.id} onClick={pin({ kind: 'project', id: p.id })}>
                  {p.name}
                </button>
                <a
                  href="#work"
                  aria-label={`${t(ui.log.caseStudy)}: ${p.name}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(`case-${p.id}`);
                  }}
                >
                  <ArrowUpRight className="flip-rtl" size={16} strokeWidth={2.2} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="wire-status" aria-live="polite">
          <b>{title}</b>
          <span>
            {ends.length ? `${t(shown ? ui.stack.runsIn : ui.stack.builtWith)} ${ends.join(lang === 'ar' ? '، ' : ', ')}` : t(ui.stack.toolkit)}
          </span>
        </p>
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
