import { BookOpen, FilePenLine, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { briefUi } from '@/content/brief';
import { ui } from '@/content/content';
import { story } from '@/content/story';
import { openBrief } from '@/lib/brief';
import { openStory } from '@/lib/story';
import { useLang } from '@/lib/i18n';
import { useTheme } from '@/lib/theme';
import { lockScroll } from '@/lib/scroll';
import { navigateTo } from '@/lib/wipe';
import { Avatar } from './Avatar';

const LINKS = [
  { id: 'about', label: ui.nav.about },
  { id: 'work', label: ui.nav.work },
  { id: 'security', label: ui.nav.security },
  { id: 'log', label: ui.nav.log },
  { id: 'stack', label: ui.nav.stack },
  { id: 'contact', label: ui.nav.contact },
] as const;

export function Header(): JSX.Element {
  const { t, toggle: toggleLang, lang } = useLang();
  const { shown: theme, toggle: toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  const menu = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  // The bar condenses once the page moves; also tracks the section under it.
  useEffect(() => {
    let frame = 0;
    const update = (): void => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      let current: string | null = null;
      for (const l of LINKS) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top <= 140) current = l.id;
      }
      setActive(current);
    };
    const onScroll = (): void => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Narrow screens: the menu fills the screen and holds the page still. Wide
  // screens: it is a card under the button that a click elsewhere puts away.
  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia('(min-width: 861px)');
    const sync = (): void => lockScroll(!wide.matches);
    const onKey = (e: KeyboardEvent): void => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      trigger.current?.focus();
    };
    const onOutside = (e: Event): void => {
      if (wide.matches && !menu.current?.contains(e.target as Node)) setOpen(false);
    };
    sync();
    wide.addEventListener('change', sync);
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    return () => {
      lockScroll(false);
      wide.removeEventListener('change', sync);
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
    };
  }, [open]);

  const go = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setOpen(false);
    void navigateTo(id);
  };

  return (
    <>
    <div className="nav-overlay" data-open={open || undefined} aria-hidden />
    <header className="site-header" data-scrolled={scrolled || undefined} data-open={open || undefined}>
      <div className="site-header-inner">
        <div className="header-start">
        <a href="#top" className="brand" onClick={go('top')} aria-label={t(ui.home)}>
          <Avatar size={42} />
        </a>
        <button type="button" className="story-btn" aria-haspopup="dialog" aria-label={t(story.open)} onClick={(e) => openStory(e.currentTarget)}>
          <BookOpen size={17} strokeWidth={2.1} aria-hidden />
          <span>{t(story.open)}</span>
        </button>
        </div>

        <div className="menu" ref={menu}>
          <button
            ref={trigger}
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={17} strokeWidth={2} aria-hidden /> : <Menu size={17} strokeWidth={2} aria-hidden />}
            {t(ui.menu)}
          </button>
          <nav className="nav" aria-label={lang === 'ar' ? 'التنقّل الرئيسي' : 'Main'}>
            <ul id="site-nav">
              {LINKS.map((l, i) => (
                <li key={l.id} style={{ '--i': i } as CSSProperties}>
                  <a href={`#${l.id}`} onClick={go(l.id)} data-active={active === l.id || undefined} aria-current={active === l.id ? 'location' : undefined}>
                    <span className="roll">
                      <span>{t(l.label)}</span>
                      <span aria-hidden>{t(l.label)}</span>
                    </span>
                  </a>
                </li>
              ))}
              <li style={{ '--i': LINKS.length } as CSSProperties}>
                <a
                  href="#story"
                  className="nav-story"
                  aria-haspopup="dialog"
                  onClick={(e) => {
                    e.preventDefault();
                    setOpen(false);
                    openStory(trigger.current);
                    trigger.current?.focus({ preventScroll: true });
                  }}
                >
                  <BookOpen size={17} strokeWidth={1.9} aria-hidden />
                  {t(story.open)}
                </a>
              </li>
              <li className="nav-brief" style={{ '--i': LINKS.length + 1 } as CSSProperties}>
                <a
                  href="#brief"
                  onClick={(e) => {
                    e.preventDefault();
                    setOpen(false);
                    openBrief();
                  }}
                >
                  <FilePenLine size={17} strokeWidth={1.9} aria-hidden />
                  {t(briefUi.menu)}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="header-tools">
          <button type="button" className="lang-btn" onClick={toggleLang} title={t(ui.langSwitchAria)}>
            <span lang={lang === 'en' ? 'ar' : 'en'}>{t(ui.langSwitch)}</span>
            <span className="sr-only">: {t(ui.langSwitchAria)}</span>
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t(ui.themeToLight) : t(ui.themeToDark)}
            title={theme === 'dark' ? t(ui.themeToLight) : t(ui.themeToDark)}
          >
            {theme === 'dark' ? <Sun size={16} strokeWidth={1.8} aria-hidden /> : <Moon size={16} strokeWidth={1.8} aria-hidden />}
          </button>
          <a
            href="#brief"
            className="brief-btn"
            onClick={(e) => {
              e.preventDefault();
              openBrief();
            }}
          >
            <FilePenLine size={15} strokeWidth={2} aria-hidden />
            {t(briefUi.menu)}
          </a>
        </div>
      </div>
    </header>
    </>
  );
}
