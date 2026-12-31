import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Maximize2, ShieldCheck } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import arabicRtl from '@/assets/kanz/arabic-rtl.avif?w=600;1000;1600&format=avif;webp&as=picture';
import kanzHome from '@/assets/kanz/home.avif?w=800;1400;1800&format=avif;webp&as=picture';
import salaryLight from '@/assets/kanz/salary-light.avif?w=600;1000;1600&format=avif;webp&as=picture';
import kanzSettings from '@/assets/kanz/settings.avif?w=600;1000;1600&format=avif;webp&as=picture';
import assasCover from '@/assets/assas/cover.avif?w=800;1400;2304&format=avif;webp&as=picture';
import assasCrawler from '@/assets/assas/crawler.avif?w=800;1400;2304&format=avif;webp&as=picture';
import assasDetections from '@/assets/assas/detections.avif?w=600;1000;1800&format=avif;webp&as=picture';
import assasIncidents from '@/assets/assas/incidents.avif?w=600;1000;1800&format=avif;webp&as=picture';
import assasPlaybook from '@/assets/assas/playbook.avif?w=600;1000;1800&format=avif;webp&as=picture';
import promptCrawl from '@/assets/prompt/crawl.avif?w=800;1400;2400&format=avif;webp&as=picture';
import promptFlow from '@/assets/prompt/flow.avif?w=600;1000;1800&format=avif;webp&as=picture';
import promptPaste from '@/assets/prompt/paste.avif?w=600;1000;1800&format=avif;webp&as=picture';
import promptReport from '@/assets/prompt/report.avif?w=600;1000;1800&format=avif;webp&as=picture';
import windowsCard from '@/assets/windows/card.avif?w=800;1400;2400&format=avif;webp&as=picture';
import windowsHome from '@/assets/windows/home.avif?w=800;1400;2400&format=avif;webp&as=picture';
import windowsMobile from '@/assets/windows/mobile.avif?w=600;1000;1800&format=avif;webp&as=picture';
import windowsPalette from '@/assets/windows/palette.avif?w=600;1000;1800&format=avif;webp&as=picture';
import windowsPlaybook from '@/assets/windows/playbook.avif?w=600;1000;1800&format=avif;webp&as=picture';
import studioCompare from '@/assets/studio/compare.avif?w=800;1400;2400&format=avif;webp&as=picture';
import studioHome from '@/assets/studio/home.avif?w=800;1400;2400&format=avif;webp&as=picture';
import studioKeywords from '@/assets/studio/keyword-scan.avif?w=600;1000;1800&format=avif;webp&as=picture';
import studioParse from '@/assets/studio/parse-check.avif?w=600;1000;1800&format=avif;webp&as=picture';
import studioXyz from '@/assets/studio/xyz-rewrite.avif?w=600;1000;1800&format=avif;webp&as=picture';
import casefileInvestigation from '@/assets/casefile/investigation.avif?w=800;1400;2304&format=avif;webp&as=picture';
import casefileForensics from '@/assets/casefile/forensics.avif?w=800;1400;2304&format=avif;webp&as=picture';
import casefileResponse from '@/assets/casefile/response.avif?w=600;1000;1800&format=avif;webp&as=picture';
import casefileShift from '@/assets/casefile/shift.avif?w=600;1000;1800&format=avif;webp&as=picture';
import casefilePath from '@/assets/casefile/path.avif?w=600;1000;1800&format=avif;webp&as=picture';
import eventsHome from '@/assets/events/home.avif?w=800;1400;2304&format=avif;webp&as=picture';
import eventsEvent from '@/assets/events/event.avif?w=800;1400;2304&format=avif;webp&as=picture';
import sentinelLab from '@/assets/sentinel/lab.avif?w=800;1440&format=avif;webp&as=picture';
import sentinelLibrary from '@/assets/sentinel/library.avif?w=800;1440&format=avif;webp&as=picture';
import sentinelConsole from '@/assets/sentinel/console.avif?w=800;1440&format=avif;webp&as=picture';
import sentinelRoadmap from '@/assets/sentinel/roadmap.avif?w=800;1440&format=avif;webp&as=picture';
import {
  assasScreens,
  casefileScreens,
  diagrams,
  eventsScreens,
  kanzScreens,
  projects,
  promptScreens,
  sentinelScreens,
  studioScreens,
  tagLabels,
  ui,
  type L,
  type Project,
  type Screen,
  windowsScreens,
} from '@/content/content';
import { useLang } from '@/lib/i18n';
import { formatDuration, formatMonth, useNow } from '@/lib/time';
import { Diagram } from './Diagram';
import { Lightbox, type LightboxShot } from './Lightbox';
import { Picture } from './Picture';
import { SectionHead, Status } from './primitives';
import { Sticker } from './Sticker';

type ShotId =
  | (typeof kanzScreens)[number]['id']
  | (typeof casefileScreens)[number]['id']
  | (typeof eventsScreens)[number]['id']
  | (typeof sentinelScreens)[number]['id']
  | (typeof assasScreens)[number]['id']
  | (typeof studioScreens)[number]['id']
  | (typeof promptScreens)[number]['id']
  | (typeof windowsScreens)[number]['id'];

const SHOT_PICS: Record<ShotId, ImagetoolsPicture> = {
  'casefile-forensics': casefileForensics,
  'casefile-investigation': casefileInvestigation,
  'casefile-response': casefileResponse,
  'casefile-path': casefilePath,
  'casefile-shift': casefileShift,
  'events-home': eventsHome,
  'events-event': eventsEvent,
  'sentinel-lab': sentinelLab,
  'sentinel-library': sentinelLibrary,
  'sentinel-console': sentinelConsole,
  'sentinel-roadmap': sentinelRoadmap,
  'kanz-home': kanzHome,
  'arabic-rtl': arabicRtl,
  'salary-light': salaryLight,
  'kanz-settings': kanzSettings,
  'assas-cover': assasCover,
  'assas-crawler': assasCrawler,
  'assas-incidents': assasIncidents,
  'assas-playbook': assasPlaybook,
  'assas-detections': assasDetections,
  'prompt-crawl': promptCrawl,
  'prompt-paste': promptPaste,
  'prompt-report': promptReport,
  'prompt-flow': promptFlow,
  'studio-compare': studioCompare,
  'studio-home': studioHome,
  'studio-parse': studioParse,
  'studio-keywords': studioKeywords,
  'studio-xyz': studioXyz,
  'windows-home': windowsHome,
  'windows-card': windowsCard,
  'windows-playbook': windowsPlaybook,
  'windows-palette': windowsPalette,
  'windows-mobile': windowsMobile,
};

/** Real screenshots per case study, and the heading above them. */
const SCREENS: Record<Project['id'], { title: L; list: readonly (Screen & { id: ShotId })[] }> = {
  casefile: { title: ui.project.screensSamples, list: casefileScreens },
  events: { title: ui.project.screens, list: eventsScreens },
  sentinel: { title: ui.project.screensApp, list: sentinelScreens },
  kanz: { title: ui.project.screens, list: kanzScreens },
  windows: { title: ui.project.screens, list: windowsScreens },
  prompt: { title: ui.project.screens, list: promptScreens },
  studio: { title: ui.project.screensSample, list: studioScreens },
  assas: { title: ui.project.screensScan, list: assasScreens },
};

const STATUS_LABEL: Record<Project['status'], L> = {
  live: ui.project.statusLive,
  local: ui.project.statusLocal,
  dev: ui.project.statusDev,
};

function tagText(tag: string, t: (s: L) => string): string {
  const label = tagLabels[tag];
  return label ? t(label) : tag;
}

function CaseStudy({ p, index, onNext }: { p: Project; index: number; onNext: () => void }): JSX.Element {
  const { t, lang } = useLang();
  const now = useNow(3_600_000);
  const concept = p.status === 'dev';
  const shots = SCREENS[p.id];
  const [zoom, setZoom] = useState<number | null>(null);
  const gallery: LightboxShot[] = shots.list.map((s) => ({ pic: SHOT_PICS[s.id], alt: t(s.alt), caption: t(s.caption) }));

  return (
    <article className="case" aria-labelledby={`case-${p.id}`}>
      <header className="case-head">
        <div className="case-title-row">
          <span className="case-index mono" aria-hidden>
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 id={`case-${p.id}`} className="case-name">
            {p.name}
          </h3>
          <Status tone={p.status === 'dev' ? 'dev' : 'live'}>{t(STATUS_LABEL[p.status])}</Status>
        </div>
        <p className="case-role">{t(p.role)}</p>
        <p className="case-meta mono">
          <span>{t(p.kind)}</span>
          <span>{t(p.where)}</span>
          <span dir="ltr">
            {formatMonth(p.start)} – {t(ui.project.present)}
          </span>
          {now ? <span>{formatDuration(p.start, now, lang)}</span> : null}
        </p>
        {p.url ? (
          <a className="btn btn-ghost btn-sm" href={p.url} target="_blank" rel="noopener noreferrer">
            {t(ui.project.visit)} {p.name}
            <span className="mono url">{p.url.replace(/^https?:\/\//, '')}</span>
            <ArrowUpRight className="flip-rtl" size={15} strokeWidth={1.9} aria-hidden />
          </a>
        ) : null}
      </header>

      <div className="case-grid">
        <section className="case-block span-2">
          <h4 className="block-title mono">
            <span>A</span> {t(ui.project.problem)}
          </h4>
          <p className="lead">{t(p.problem)}</p>
        </section>

        <section className="case-block split-start">
          <h4 className="block-title mono">
            <span>B</span> {t(ui.project.does)}
          </h4>
          <ul className="points">
            {p.does.map((d) => (
              <li key={d.en}>{t(d)}</li>
            ))}
          </ul>
        </section>

        <section className="case-block">
          <h4 className="block-title mono">
            <span>C</span> {t(ui.project.built)}
          </h4>
          <p>{t(p.built)}</p>
          <ul className="tags" aria-label="Tags">
            {p.tags.map((tag) => (
              <li key={tag} className="tag mono">
                {tagText(tag, t)}
              </li>
            ))}
          </ul>
        </section>

        <div className="case-block span-2 flush">
          <Diagram
            data={diagrams[p.id]}
            label={concept ? t(ui.project.concept) : t(ui.project.architecture)}
            concept={concept}
          />
        </div>

        <section className="case-block span-2 flush" aria-label={t(shots.title)}>
          <h4 className="block-title mono">
            <span>↳</span> {t(shots.title)}
          </h4>
          <ul className="shots">
            {shots.list.map((s, i) => (
              <li key={s.caption.en} className="shot" data-wide={s.wide || undefined}>
                <figure>
                  <button type="button" className="shot-frame" onClick={() => setZoom(i)} aria-haspopup="dialog">
                    <span className="shot-dots" aria-hidden>
                      <i />
                      <i />
                      <i />
                      <span className="shot-zoom">
                        <Maximize2 size={12} strokeWidth={2.2} />
                      </span>
                    </span>
                    <Picture
                      pic={SHOT_PICS[s.id]}
                      alt={t(s.alt)}
                      sizes={s.wide ? '(min-width: 1100px) 1000px, 92vw' : '(min-width: 1100px) 330px, (min-width: 700px) 30vw, 92vw'}
                    />
                    <span className="sr-only">{t(ui.project.zoom)}</span>
                  </button>
                  <figcaption className="mono">{t(s.caption)}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          {zoom !== null ? <Lightbox shots={gallery} index={zoom} onIndex={setZoom} onClose={() => setZoom(null)} /> : null}
        </section>

        <section className="case-block split-start">
          <h4 className="block-title mono">
            <span>D</span> {t(ui.project.security)}
          </h4>
          <ul className="checks">
            {p.security.map((s) => (
              <li key={s.en}>
                <ShieldCheck size={16} strokeWidth={1.8} aria-hidden />
                <span>{t(s)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="case-block">
          <h4 className="block-title mono">
            <span>E</span> {t(ui.project.status)}
          </h4>
          <p>{t(p.statusNote)}</p>
          {p.shipped ? (
            <>
              <p className="sub-title">{t(p.status === 'live' ? ui.project.shipped : ui.project.working)}</p>
              <ul className="shipped">
                {p.shipped.map((s) => (
                  <li key={s.en}>
                    <Check size={14} strokeWidth={2.2} aria-hidden />
                    <span>{t(s)}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </section>
      </div>
      <NextCase index={index} onNext={onNext} />
    </article>
  );
}

/** End-of-slide link to the next case study (wraps to the first). */
function NextCase({ index, onNext }: { index: number; onNext: () => void }): JSX.Element {
  const { t } = useLang();
  const next = projects[(index + 1) % projects.length]!;
  return (
    <button type="button" className="case-next" onClick={onNext}>
      <span className="case-next-label mono">{t(ui.project.nextProject)}</span>
      <span className="case-next-name">{next.name}</span>
      <ArrowRight className="flip-rtl" size={20} strokeWidth={2} aria-hidden />
    </button>
  );
}

/**
 * The case studies as a swipeable carousel: native scroll-snap does the
 * swiping (touch, trackpad, shift+wheel), tabs and arrows drive it too, and
 * the track takes the height of the slide on screen so short slides don't
 * leave a gap. Slides off screen are inert, so focus never lands in them.
 */
export function Projects(): JSX.Element {
  const { t, lang } = useLang();
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [height, setHeight] = useState<number | undefined>(undefined);
  const frame = useRef(0);
  const target = useRef<number | null>(null);
  const settle = useRef(0);

  /** The slide whose left edge sits closest to the track's. */
  const nearest = useCallback((): number => {
    const tr = track.current;
    if (!tr) return 0;
    const left = tr.getBoundingClientRect().left;
    let best = 0;
    let dist = Infinity;
    slides.current.forEach((el, i) => {
      if (!el) return;
      const d = Math.abs(el.getBoundingClientRect().left - left);
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    return best;
  }, []);

  /** How far slide i's left edge is from the track's (0 when it is in place). */
  const offset = useCallback((i: number): number => {
    const tr = track.current;
    const el = slides.current[i];
    if (!tr || !el) return 0;
    return el.getBoundingClientRect().left - tr.getBoundingClientRect().left;
  }, []);

  /** An arrow or tab glide has ended: snapping back on, state from the track. */
  const land = useCallback(() => {
    window.clearTimeout(settle.current);
    const tr = track.current;
    if (tr) tr.style.scrollSnapType = '';
    if (target.current === null) return;
    target.current = null;
    setActive(nearest());
  }, [nearest]);

  const show = useCallback(
    (i: number, smooth = true) => {
      const tr = track.current;
      if (!tr || !slides.current[i]) return;
      const to = tr.scrollLeft + offset(i);
      const glide = smooth && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.clearTimeout(settle.current);
      if (glide && Math.abs(offset(i)) > 1) {
        // Snapping is paused while the track glides, so a second click can
        // retarget the glide instead of being cut short by a snap. The scroll
        // handler ignores the slides passed on the way and calls land() once
        // slide i is in place (or after a timeout, e.g. a swipe took over).
        target.current = i;
        tr.style.scrollSnapType = 'none';
        settle.current = window.setTimeout(land, 1200);
        tr.scrollTo({ left: to, behavior: 'smooth' });
      } else {
        target.current = null;
        tr.style.scrollSnapType = '';
        tr.scrollTo({ left: to, behavior: 'auto' });
      }
      setActive(i);
    },
    [land, offset],
  );

  // Which slide is on screen, from the track's scroll position.
  useEffect(() => {
    const tr = track.current;
    if (!tr) return;
    const onScroll = (): void => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        const aim = target.current;
        if (aim !== null) {
          if (Math.abs(offset(aim)) <= 1) land();
          return;
        }
        setActive(nearest());
      });
    };
    // A finger or wheel on the track takes over from any glide in progress.
    const takeOver = (): void => {
      if (target.current !== null) land();
    };
    tr.addEventListener('scroll', onScroll, { passive: true });
    tr.addEventListener('touchstart', takeOver, { passive: true });
    tr.addEventListener('wheel', takeOver, { passive: true });
    return () => {
      tr.removeEventListener('touchstart', takeOver);
      tr.removeEventListener('wheel', takeOver);
      tr.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame.current);
      window.clearTimeout(settle.current);
    };
  }, [land, nearest, offset]);

  // Track height follows the visible slide; the others are inert.
  useEffect(() => {
    const el = slides.current[active];
    slides.current.forEach((s, i) => {
      if (s) s.inert = i !== active;
    });
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    setHeight(el.offsetHeight);
    return () => ro.disconnect();
  }, [active]);

  // Keep the slide in place when the layout direction or width changes.
  useEffect(() => {
    const onResize = (): void => show(active, false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [active, show]);
  useEffect(() => {
    show(active, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  // On narrow screens the rail scrolls: keep the active card in view and fade
  // whichever edge still has cards behind it.
  const edges = useCallback(() => {
    const r = rail.current;
    if (!r) return;
    const x = Math.abs(r.scrollLeft);
    const more = r.scrollWidth - r.clientWidth > 2;
    r.toggleAttribute('data-more-start', more && x > 4);
    r.toggleAttribute('data-more-end', more && x + r.clientWidth < r.scrollWidth - 4);
  }, []);
  useEffect(() => {
    const r = rail.current;
    if (!r) return;
    edges();
    r.addEventListener('scroll', edges, { passive: true });
    window.addEventListener('resize', edges, { passive: true });
    return () => {
      r.removeEventListener('scroll', edges);
      window.removeEventListener('resize', edges);
    };
  }, [edges]);
  useEffect(() => {
    const r = rail.current;
    const tab = r?.children[active] as HTMLElement | undefined;
    if (!r || !tab || r.scrollWidth <= r.clientWidth) return;
    const box = r.getBoundingClientRect();
    const at = tab.getBoundingClientRect();
    const pad = 28;
    let dx = 0;
    if (at.left < box.left + pad) dx = at.left - box.left - pad;
    else if (at.right > box.right - pad) dx = at.right - box.right + pad;
    if (!dx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    r.scrollBy({ left: dx, behavior: reduce ? 'auto' : 'smooth' });
  }, [active, lang]);

  // Links elsewhere on the page (index, recruiter card) ask for a case by id.
  useEffect(() => {
    const onCase = (e: Event): void => {
      const id = (e as CustomEvent<string>).detail;
      const i = projects.findIndex((p) => `case-${p.id}` === id);
      if (i >= 0) show(i, false);
    };
    window.addEventListener('fb:case', onCase);
    return () => window.removeEventListener('fb:case', onCase);
  }, [show]);

  const goTo = (i: number, toTop = false): void => {
    const n = (i + projects.length) % projects.length;
    show(n);
    if (toTop && bar.current && bar.current.getBoundingClientRect().top < 0) {
      bar.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const onTabsKey = (e: React.KeyboardEvent): void => {
    const fwd = lang === 'ar' ? 'ArrowLeft' : 'ArrowRight';
    const back = lang === 'ar' ? 'ArrowRight' : 'ArrowLeft';
    let n = -1;
    if (e.key === fwd) n = (active + 1) % projects.length;
    else if (e.key === back) n = (active - 1 + projects.length) % projects.length;
    else if (e.key === 'Home') n = 0;
    else if (e.key === 'End') n = projects.length - 1;
    if (n < 0) return;
    e.preventDefault();
    goTo(n);
    document.getElementById(`case-tab-${projects[n]!.id}`)?.focus();
  };

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <SectionHead
        id="work-title"
        note={ui.notes.building}
        title={ui.section.projects}
        count={projects.length}
        sticker={<Sticker name="browser" size={92} rot={0} drift={-20} float />}
      />
      <div className="carousel" aria-roledescription={t(ui.project.carousel)}>
        <div ref={bar} className="carousel-bar">
          <div ref={rail} className="carousel-tabs" role="tablist" aria-label={t(ui.section.projects)} onKeyDown={onTabsKey}>
            {projects.map((p, i) => (
              <button
                key={p.id}
                id={`case-tab-${p.id}`}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-controls={`case-slide-${p.id}`}
                tabIndex={i === active ? 0 : -1}
                className="carousel-tab"
                onClick={() => goTo(i)}
              >
                <span className="carousel-tab-top mono" aria-hidden>
                  <span dir="ltr">{String(i + 1).padStart(2, '0')}</span>
                  <i className="carousel-tab-dot" data-tone={p.status === 'dev' ? 'dev' : 'live'} />
                </span>
                <span className="carousel-tab-name">{p.name}</span>
                <span className="carousel-tab-meta mono">{t(STATUS_LABEL[p.status])}</span>
              </button>
            ))}
          </div>
          <div className="carousel-nav">
            <span className="carousel-count mono" dir="ltr" aria-hidden>
              <b>{String(active + 1).padStart(2, '0')}</b>
              <span>/ {String(projects.length).padStart(2, '0')}</span>
            </span>
            <span className="carousel-steps" aria-hidden>
              {projects.map((p, i) => (
                <i key={p.id} data-state={i === active ? 'on' : i < active ? 'past' : undefined} />
              ))}
            </span>
            <span className="carousel-hint mono" aria-hidden>
              {t(ui.project.swipe)}
            </span>
            <span className="carousel-arrows">
              <button type="button" className="icon-btn carousel-arrow" onClick={() => goTo(active - 1)} aria-label={t(ui.project.prevProject)}>
                <ArrowLeft className="flip-rtl" size={17} strokeWidth={2} aria-hidden />
              </button>
              <button type="button" className="icon-btn carousel-arrow" onClick={() => goTo(active + 1)} aria-label={t(ui.project.nextProjectAria)}>
                <ArrowRight className="flip-rtl" size={17} strokeWidth={2} aria-hidden />
              </button>
            </span>
          </div>
        </div>
        <div ref={track} className="carousel-track" style={height ? { height } : undefined}>
          {projects.map((p, i) => (
            <div
              key={p.id}
              id={`case-slide-${p.id}`}
              ref={(el) => {
                slides.current[i] = el;
              }}
              className="carousel-slide"
              role="tabpanel"
              aria-labelledby={`case-tab-${p.id}`}
              aria-roledescription={t(ui.project.slide)}
              data-active={i === active || undefined}
            >
              <CaseStudy p={p} index={i} onNext={() => goTo(i + 1, true)} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
