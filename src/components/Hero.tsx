import { ArrowDown, ArrowUpRight, BookOpen, Mail } from 'lucide-react';
import type { CSSProperties } from 'react';
import { identity, ui } from '@/content/content';
import { story } from '@/content/story';
import { Rich, useLang } from '@/lib/i18n';
import { useMagnetic } from '@/lib/motion';
import { scrollToId } from '@/lib/scroll';
import { openStory } from '@/lib/story';
import { LocalTime } from './primitives';
import { RoleTicker } from './RoleTicker';
import { SignalField } from './SignalField';
import { Sticker } from './Sticker';

/**
 * The one orchestrated moment on the page, in pure CSS so it starts with the
 * first paint of the prerendered HTML: construction lines draw in, the name
 * rises out of its masks, then the details settle.
 * It only runs when <html> has the `intro` class (set before paint unless the
 * visitor prefers reduced motion). Two stickers slap on beside the name as the
 * intro ends; the rest of the page reveals itself as you scroll (lib/reveal).
 */
export function Hero(): JSX.Element {
  const { t } = useLang();
  const primary = useMagnetic<HTMLAnchorElement>();
  const secondary = useMagnetic<HTMLAnchorElement>();
  const third = useMagnetic<HTMLAnchorElement>();

  return (
    <section className="hero" aria-labelledby="hero-name">
      <SignalField />
      <div className="hero-guides" aria-hidden>
        <i data-intro="guide" style={{ top: '18%' }} />
        <i data-intro="guide" style={{ top: '82%' }} />
      </div>

      <div className="hero-text">
        <div className="hero-kicker" data-intro="fade" style={{ '--i': 0 } as CSSProperties}>
          <a
            className="hire-badge"
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToId('hire');
            }}
          >
            <span className="hire-pulse" aria-hidden />
            <b>{t(ui.hire.badge)}</b>
            <span className="hire-roles">{t(ui.hire.badgeRoles)}</span>
          </a>
          <LocalTime />
        </div>

        <div className="hero-title">
          <h1 id="hero-name" className="hero-name">
            {identity.nameDisplay.map((w, k) => (
              <span key={w} className="mask">
                <span data-intro="name" style={{ '--i': k } as CSSProperties}>
                  {w}
                </span>
                {k === 0 ? ' ' : null}
              </span>
            ))}
          </h1>
          <Sticker name="lock" size={150} rot={0} className="stk-hero-lock" drift={-26} delay={0} intro />
          <Sticker name="code" size={84} rot={0} className="stk-hero-code" drift={34} delay={180} intro float />
          <span className="sticker-hint" aria-hidden>
            <span className="note-text">{t(ui.stickers.hint)}</span>
            <svg className="note-arrow" viewBox="0 0 44 40" width="44" height="40">
              <path d="M3 34c12 1 24-5 30-16c2-4 3-8 3-13" />
              <path d="M30 10l6-6l5 7" />
            </svg>
          </span>
        </div>

        <div data-intro="fade" style={{ '--i': 1 } as CSSProperties}>
          <RoleTicker />
        </div>

        <p className="hero-oneline" data-intro="fade" style={{ '--i': 2 } as CSSProperties}>
          {t(identity.oneLine)}
        </p>
        <p className="hero-promise" data-intro="fade" style={{ '--i': 3 } as CSSProperties}>
          <Rich text={t(identity.promise)} />
        </p>

        <div className="hero-ctas" data-intro="fade" style={{ '--i': 4 } as CSSProperties}>
          <a ref={primary} className="btn btn-primary" href={`mailto:${identity.email}`}>
            <Mail size={17} strokeWidth={1.9} aria-hidden />
            {t(ui.writeToMe)}
            <ArrowUpRight className="flip-rtl" size={16} strokeWidth={1.9} aria-hidden />
          </a>
          <a
            ref={secondary}
            className="btn btn-ghost"
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              scrollToId('work');
            }}
          >
            {t(ui.seeWork)}
            <ArrowDown size={16} strokeWidth={1.9} aria-hidden />
          </a>
          <a
            ref={third}
            className="btn btn-story"
            href="#story"
            aria-haspopup="dialog"
            onClick={(e) => {
              e.preventDefault();
              openStory(e.currentTarget);
            }}
          >
            <BookOpen size={17} strokeWidth={1.9} aria-hidden />
            {t(story.open)}
          </a>
        </div>
      </div>
    </section>
  );
}
