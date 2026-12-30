import { ArrowRight, X } from 'lucide-react';
import { useCallback, useEffect, useId, useRef, type ReactNode } from 'react';
import '@fontsource-variable/playpen-sans';
import '@fontsource-variable/playpen-sans-arabic';
import portrait from '@/assets/story/fouad.webp?w=1000&format=webp&quality=82&as=url';
import ouarzazate from '@/assets/story/ouarzazate.webp?w=1400&format=webp&quality=82&as=url';
import { story } from '@/content/story';
import { Rich, useLang } from '@/lib/i18n';
import { prefersReducedMotion } from '@/lib/motion';
import { navigateTo } from '@/lib/wipe';

export interface Point {
  x: number;
  y: number;
}

/** One wide brush, back and forth down the picture; it uncovers the painting. */
const BRUSH = 'M-60 60 L1460 20 L-60 200 L1460 170 L-60 350 L1460 320 L-60 500 L1460 470 L-60 650 L1460 620 L-60 800 L1460 780 L-60 950 L1460 930 L-60 1090 L1460 1080 L-60 1240 L1460 1230 L-60 1390';

/** A painting that is brushed onto the paper when its page comes up. */
function Painting({ src, alt, width = 1400, height }: { src: string; alt: string; width?: number; height: number }): JSX.Element {
  const id = useId().replace(/:/g, '');
  return (
    <svg className="story-art" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={alt}>
      <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width={width} height={height}>
        <path className="story-brush" d={BRUSH} pathLength={1} />
      </mask>
      <image href={src} width={width} height={height} mask={`url(#${id})`} />
    </svg>
  );
}

function Leaf({ label, className, children }: { label: string; className?: string; children: ReactNode }): JSX.Element {
  return (
    <section className={`story-leaf ${className ?? ''}`} aria-label={label}>
      {children}
    </section>
  );
}

/**
 * "My story": a two-page picture book on paper, over the site. It opens as a
 * circle growing out of the button that was pressed. Reduced motion: it
 * simply appears, fully painted.
 */
export default function Story({ origin, onClose }: { origin: Point | null; onClose: () => void }): JSX.Element {
  const { t } = useLang();
  const dlg = useRef<HTMLDialogElement>(null);
  const book = useRef<HTMLDivElement>(null);
  const second = useRef<HTMLDivElement>(null);
  const closing = useRef(false);

  const circle = useCallback((): [string, string] => {
    const x = origin?.x ?? window.innerWidth / 2;
    const y = origin?.y ?? window.innerHeight / 2;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    return [`circle(0px at ${x}px ${y}px)`, `circle(${Math.ceil(r)}px at ${x}px ${y}px)`];
  }, [origin]);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (!d.open) {
      d.showModal();
      book.current?.focus({ preventScroll: true });
      if (!prefersReducedMotion()) {
        const [from, to] = circle();
        d.animate({ clipPath: [from, to] }, { duration: 750, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' });
      }
    }
    document.documentElement.classList.add('is-locked');
    return () => document.documentElement.classList.remove('is-locked');
  }, [circle]);

  // Each page paints itself the first time it is on screen.
  useEffect(() => {
    const root = book.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.setAttribute('data-on', '');
          io.unobserve(e.target);
        }),
      { root, threshold: 0.45 },
    );
    root.querySelectorAll('.story-leaf').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const close = async (then?: () => void): Promise<void> => {
    const d = dlg.current;
    if (!d || closing.current) return;
    closing.current = true;
    if (!prefersReducedMotion()) {
      const [to, from] = circle();
      await d.animate({ clipPath: [from, to] }, { duration: 480, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'forwards' }).finished.catch(() => undefined);
    }
    d.close();
    then?.();
  };

  const turn = (): void => second.current?.scrollIntoView({ behavior: prefersReducedMotion() ? 'instant' : 'smooth' });

  return (
    <dialog
      ref={dlg}
      className="story"
      data-lenis-prevent
      aria-label={t(story.open)}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        void close();
      }}
    >
      <button type="button" className="story-close" aria-label={t(story.close)} title={t(story.close)} onClick={() => void close()}>
        <X size={20} strokeWidth={2} aria-hidden />
      </button>
      <div ref={book} className="story-book" tabIndex={0} role="group" aria-label={t(story.open)}>
        <Leaf label={t(story.home.label)} className="story-home">
          <p className="story-ink story-before">{t(story.home.before)}</p>
          <div className="story-frame">
            <Painting src={ouarzazate} alt={t(story.home.alt)} height={754} />
            <svg className="story-sun" viewBox="0 0 80 80" aria-hidden>
              <path d="M10 44C9 32 11 20 14 8M30 50C37 38 46 27 57 18M42 65C52 60 62 58 74 57" />
            </svg>
          </div>
          <p className="story-ink story-after">
            <Rich text={t(story.home.after)} />
          </p>
          <button type="button" className="story-turn" onClick={turn}>
            {t(story.turn)}
            <svg viewBox="0 0 32 43" width="26" height="35" aria-hidden>
              <path d="M15 3c3 10 0 22 1 35M5 27c5 3 9 7 11 12 2-6 6-10 11-14" />
            </svg>
          </button>
        </Leaf>
        <div ref={second}>
          <Leaf label={t(story.computer.label)} className="story-computer">
            <div className="story-frame">
              <Painting src={portrait} alt={t(story.computer.alt)} width={1000} height={1175} />
            </div>
            <div className="story-copy">
              <p className="story-ink">
                <Rich text={t(story.computer.line)} />
              </p>
              <p className="story-ink story-aside">{t(story.computer.aside)}</p>
              <button type="button" className="story-work" onClick={() => void close(() => void navigateTo('work'))}>
                {t(story.work)}
                <ArrowRight className="flip-rtl" size={18} strokeWidth={2.2} aria-hidden />
              </button>
            </div>
          </Leaf>
        </div>
      </div>
    </dialog>
  );
}
