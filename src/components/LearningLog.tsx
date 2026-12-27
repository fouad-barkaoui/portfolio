import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { tagLabels, ui } from '@/content/content';
import { log } from '@/content/log';
import { useLang } from '@/lib/i18n';
import { scrollToId } from '@/lib/scroll';
import { SectionHead, Status } from './primitives';
import { Sticker } from './Sticker';

const STATUS_LABEL = { live: ui.project.statusLive, dev: ui.project.statusDev, local: ui.project.statusLocal } as const;
const DAY = 86_400_000;
/** Empty days drawn past both ends, so the needle always has a ruler around it. */
const PAD = 45;
/** Distance between two days on the ruler, in px; matches --pitch in index.css. */
const PITCH = 10;

const hasDay = (date: string): boolean => date.length > 7;
/** 'YYYY-MM' entries share their month out evenly, in the order they are listed. */
const dates = log.map((e, i) => {
  if (hasDay(e.date)) return e.date;
  const month = log.map((x, k) => (x.date === e.date ? k : -1)).filter((k) => k >= 0);
  const day = Math.round((30 * (month.indexOf(i) + 1)) / (month.length + 1));
  return `${e.date}-${String(day).padStart(2, '0')}`;
});
const time = (iso: string): number => Date.parse(`${iso}T00:00:00Z`);
const first = time(dates[0]!);
/** Each entry's place on the ruler, in days since the first one. */
const spots = dates.map((d) => Math.round((time(d) - first) / DAY));
const lastDay = spots[spots.length - 1]!;
const days = Array.from({ length: lastDay + PAD * 2 + 1 }, (_, i) => i - PAD);
const newest = log.length - 1;

const nearest = (day: number): number => spots.reduce((best, s, i) => (Math.abs(s - day) < Math.abs(spots[best]! - day) ? i : best), 0);

/** `code` and [text](url) inside a log line. */
function Line({ text }: { text: string }): JSX.Element {
  const parts: ReactNode[] = text.split(/(`[^`]+`|\[[^\]]+\]\(https:[^)]+\))/).map((p, i) => {
    if (p.startsWith('`')) {
      return (
        <code key={i} dir="ltr">
          {p.slice(1, -1)}
        </code>
      );
    }
    const link = /^\[([^\]]+)\]\((.+)\)$/.exec(p);
    if (!link) return p;
    return (
      <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">
        {link[1]}
        <ArrowUpRight className="flip-rtl" size={14} strokeWidth={2.2} aria-hidden />
      </a>
    );
  });
  return <span>{parts}</span>;
}

/**
 * A dated log read through a ruler: one mark per day, tall ones where there is
 * a project. Drag it, click a mark, or use the arrows. Every entry stays in the
 * page (stacked in one cell), so the card never changes height.
 */
export function LearningLog(): JSX.Element {
  const { t, lang } = useLang();
  const [at, setAt] = useState(newest);
  const [moved, setMoved] = useState(false);
  const ruler = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; from: number; to: number; far: boolean } | null>(null);

  const format = (iso: string, opts: Intl.DateTimeFormatOptions): string =>
    new Intl.DateTimeFormat(lang === 'ar' ? 'ar-MA' : opts.month === 'short' ? 'en-US' : 'en-GB', { ...opts, timeZone: 'UTC', numberingSystem: 'latn' }).format(time(iso));
  const long = (i: number): string => format(dates[i]!, { ...(hasDay(log[i]!.date) ? { day: 'numeric' } : {}), month: 'long', year: 'numeric' });
  const number = (i: number): string => `#${String(i + 1).padStart(3, '0')}`;

  const go = (i: number): void => {
    const next = Math.max(0, Math.min(newest, i));
    setMoved(true);
    setAt(next);
    ruler.current?.style.setProperty('--pos', String(spots[next]));
  };

  const onKeyDown = (e: KeyboardEvent): void => {
    const step: Record<string, number> = { ArrowLeft: at - 1, ArrowDown: at - 1, ArrowRight: at + 1, ArrowUp: at + 1, Home: 0, End: newest };
    const next = step[e.key];
    if (next === undefined) return;
    e.preventDefault();
    go(next);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>): void => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, from: spots[at]!, to: spots[at]!, far: false };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>): void => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.far && Math.abs(dx) < 4) return;
    d.far = true;
    d.to = Math.max(-3, Math.min(lastDay + 3, d.from - dx / PITCH));
    e.currentTarget.dataset.dragging = '';
    e.currentTarget.style.setProperty('--pos', d.to.toFixed(2));
    setMoved(true);
    setAt(nearest(d.to));
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>): void => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    delete e.currentTarget.dataset.dragging;
    if (d.far) {
      go(nearest(d.to));
      return;
    }
    if (e.type !== 'pointerup') return;
    const r = e.currentTarget.getBoundingClientRect();
    go(nearest(spots[at]! + (e.clientX - r.left - r.width / 2) / PITCH));
  };

  const current = log[at]!;

  return (
    <section id="log" className="section" aria-labelledby="log-title">
      <SectionHead
        id="log-title"
        note={ui.notes.log}
        title={ui.section.log}
        count={log.length}
        sub={ui.section.logSub}
        sticker={<Sticker name="sparkles" size={76} rot={10} drift={-18} />}
      />

      <div className="log card" data-reveal="up">
        <div className="log-stack">
          {log.map((e, i) => (
            <article key={e.name.en} className="log-entry" data-on={i === at || undefined} data-side={i < at ? 'past' : i > at ? 'next' : undefined} aria-hidden={i !== at}>
              <div className="log-when">
                <time dateTime={e.date} aria-label={long(i)}>
                  <b>{format(dates[i]!, hasDay(e.date) ? { day: '2-digit' } : { month: 'short' })}</b>
                  <span>{format(dates[i]!, hasDay(e.date) ? { month: 'long', year: 'numeric' } : { year: 'numeric' })}</span>
                </time>
              </div>
              <div className="log-what">
                <p className="log-meta mono">
                  <span dir="ltr">{number(i)}</span>
                  <Status tone={e.status === 'dev' ? 'dev' : 'live'}>{t(STATUS_LABEL[e.status])}</Status>
                </p>
                <h3 className="log-title">{t(e.name)}</h3>
                <ul className="log-lines">
                  {e.lines.map((line, k) => (
                    <li key={line.en} style={{ '--k': k } as CSSProperties}>
                      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden focusable="false">
                        <path d="M4 10.5l4 4.2L16.5 5.5" pathLength={1} />
                      </svg>
                      <Line text={t(line)} />
                    </li>
                  ))}
                </ul>
                <h4 className="log-label mono">{t(ui.section.builtWith)}</h4>
                <ul className="log-tech">
                  {e.tech.map((name) => (
                    <li key={name}>{tagLabels[name] ? t(tagLabels[name]) : name}</li>
                  ))}
                </ul>
                {e.project || e.url ? (
                  <p className="log-links">
                    {e.project ? (
                      <a
                        href="#work"
                        onClick={(ev) => {
                          ev.preventDefault();
                          scrollToId(`case-${e.project}`);
                        }}
                      >
                        {t(ui.log.caseStudy)}
                      </a>
                    ) : null}
                    {e.url ? (
                      <a href={e.url} target="_blank" rel="noopener noreferrer" aria-label={`${t(ui.project.visit)} ${t(e.name)}`}>
                        {t(ui.project.visit)}
                        <ArrowUpRight className="flip-rtl" size={16} strokeWidth={2.2} aria-hidden />
                      </a>
                    ) : null}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        <div className="log-scrub" dir="ltr">
          <button type="button" className="log-arrow" onClick={() => go(at - 1)} disabled={at === 0} aria-label={t(ui.log.prev)} title={t(ui.log.prev)}>
            <ArrowLeft size={19} strokeWidth={2} aria-hidden />
          </button>
          <div
            ref={ruler}
            className="log-ruler"
            role="slider"
            tabIndex={0}
            aria-label={t(ui.log.ruler)}
            aria-valuemin={1}
            aria-valuemax={log.length}
            aria-valuenow={at + 1}
            aria-valuetext={`${t(current.name)}, ${long(at)}`}
            style={{ '--pos': lastDay } as CSSProperties}
            onKeyDown={onKeyDown}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <div className="log-strip" aria-hidden>
              {days.map((d) => {
                const iso = new Date(first + d * DAY).toISOString().slice(0, 10);
                return (
                  <i key={d} data-entry={spots.includes(d) || undefined} data-on={spots[at] === d || undefined} style={{ '--i': d } as CSSProperties}>
                    {iso.endsWith('-01') ? <span lang={lang}>{format(iso, { month: 'short' })}</span> : null}
                  </i>
                );
              })}
            </div>
            <span className="log-needle" aria-hidden />
          </div>
          <button type="button" className="log-arrow" onClick={() => go(at + 1)} disabled={at === newest} aria-label={t(ui.log.next)} title={t(ui.log.next)}>
            <ArrowRight size={19} strokeWidth={2} aria-hidden />
          </button>
        </div>
        <p className="sr-only" aria-live="polite">
          {moved ? `${t(current.name)}, ${long(at)}` : ''}
        </p>
      </div>
    </section>
  );
}
