import {
  ArrowUp,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  FileBadge,
  FilePenLine,
  FileText,
  GraduationCap,
  IdCard,
  Mail,
  Route,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { identity, motto, projects, socials, soon, ui, type L, type Slot, type SlotId, type Social } from '@/content/content';
import { useLang } from '@/lib/i18n';
import { prefersReducedMotion, useMagnetic } from '@/lib/motion';
import { scrollToId } from '@/lib/scroll';
import { briefUi } from '@/content/brief';
import { openBrief } from '@/lib/brief';
import { Avatar } from './Avatar';
import { BrandIcon, isBrand } from './BrandIcons';
import { Signature } from './Signature';
import { SignalField } from './SignalField';
import { CopyEmail, SectionHead, Status } from './primitives';
import { Sticker } from './Sticker';

/* ── Experience & Recognition: empty on purpose ────────────────────────
   Each panel is a bordered card of cells split by hairlines, one cell per
   kind of entry it will hold. Real entries replace the cells later.       */

const SLOT_ICONS: Record<SlotId, LucideIcon> = {
  role: BriefcaseBusiness,
  internship: GraduationCap,
  position: IdCard,
  certificate: FileBadge,
  award: Award,
  program: Route,
};

function SoonPanel({ id, note, title, slots }: { id: string; note: L; title: L; slots: readonly Slot[] }): JSX.Element {
  const { t } = useLang();
  return (
    <section className="soon-col" aria-labelledby={id}>
      <SectionHead id={id} note={note} title={title} after={<Status>{t(ui.status.soon)}</Status>} />
      <div className="slots" data-reveal="up">
        <ul className="slots-grid">
          {slots.map((s) => {
            const Icon = SLOT_ICONS[s.id];
            return (
              <li key={s.id} className="slot">
                <Icon className="slot-icon" size={24} strokeWidth={1.75} aria-hidden />
                <h3 className="slot-title">{t(s.title)}</h3>
                <p className="slot-text">{t(s.text)}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function SoonPanels(): JSX.Element {
  return (
    <div className="section soon-grid">
      <SoonPanel id="experience-title" note={ui.notes.worked} title={ui.section.experience} slots={soon.experience} />
      <SoonPanel id="recognition-title" note={ui.notes.milestones} title={ui.section.recognition} slots={soon.recognition} />
    </div>
  );
}

/* ── Motto ────────────────────────────────────────────────────────────── */

function Sparkle({ className }: { className: string }): JSX.Element {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden>
      <path d="M12 0c.9 6.4 5.6 11.1 12 12-6.4.9-11.1 5.6-12 12-.9-6.4-5.6-11.1-12-12C6.4 11.1 11.1 6.4 12 0Z" />
    </svg>
  );
}

export function Motto(): JSX.Element {
  const { t } = useLang();
  return (
    <div className="motto-wrap">
      <figure className="motto">
        <blockquote className="sr-only">
          {t(motto.lead)} {t(motto.big)}
        </blockquote>
        <p className="motto-lead" aria-hidden data-reveal="up">
          <span className="motto-bubble">
            <i />
            <i />
            <i />
          </span>
          <span className="motto-lead-text">{t(motto.lead)}</span>
        </p>
        <p className="motto-big" aria-hidden>
          <Sticker name="flame" size={70} rot={-14} className="stk-motto" drift={-22} delay={520} />
          <span className="motto-sel" data-reveal="select">
            {t(motto.big)}
            <i className="motto-handle is-start" />
            <i className="motto-handle is-end" />
          </span>
          <span className="motto-sparks" data-reveal="twinkle">
            <Sparkle className="is-a" />
            <Sparkle className="is-b" />
            <Sparkle className="is-c" />
          </span>
        </p>
      </figure>
    </div>
  );
}

/* ── Contact ──────────────────────────────────────────────────────────── */

function SocialTile({ s }: { s: Social }): JSX.Element {
  const { t } = useLang();
  const noteId = s.note ? `social-note-${s.id}` : undefined;
  const body = (
    <>
      <span className="social-icon" data-brand={isBrand(s.id) ? s.id : undefined} aria-hidden>
        {isBrand(s.id) ? <BrandIcon id={s.id} size={20} /> : <FileText size={18} strokeWidth={1.7} />}
      </span>
      <span className="social-text">
        <span className="social-name">
          {t(s.name)}
          {s.status ? <Status>{t(ui.status[s.status])}</Status> : null}
        </span>
        <span className="social-handle" dir="auto">
          {t(s.handle)}
        </span>
        {s.note ? (
          <span id={noteId} className="social-note">
            {t(s.note)}
          </span>
        ) : null}
      </span>
      {s.url ? <ArrowUpRight className="social-go flip-rtl" size={16} strokeWidth={1.8} aria-hidden /> : null}
    </>
  );
  return s.url ? (
    <a className="social" href={s.url} target="_blank" rel="noopener noreferrer me" aria-describedby={noteId}>
      {body}
    </a>
  ) : (
    <div className="social is-locked" aria-describedby={noteId}>
      {body}
    </div>
  );
}

/** The 30-second version for recruiters: roles, proof, how to reach me. */
function HireCard(): JSX.Element {
  const { t } = useLang();
  return (
    <aside id="hire" className="hire" aria-labelledby="hire-title" tabIndex={-1} data-reveal="up">
      <Sticker name="eye-splat" size={74} rot={14} className="stk-hire" drift={-14} delay={260} />
      <p className="hire-head">
        <span className="hire-pulse" aria-hidden />
        <span className="mono">{t(ui.hire.badge)}</span>
      </p>
      <h3 id="hire-title" className="hire-title">
        {t(ui.hire.title)}
      </h3>
      <dl className="hire-list">
        <div>
          <dt className="mono">{t(ui.hire.looking)}</dt>
          <dd>
            {ui.hire.roles.map((r) => (
              <span key={r.en} className="hire-role">
                {t(r)}
              </span>
            ))}
            <span className="hire-where">{t(ui.hire.based)}</span>
          </dd>
        </div>
        <div>
          <dt className="mono">{t(ui.hire.proof)}</dt>
          <dd>
            <ul className="hire-proofs">
              {ui.hire.proofs.map((p) => (
                <li key={p.id}>
                  <a
                    href={`#${p.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToId(p.id);
                    }}
                  >
                    <span>{t(p.text)}</span>
                    <b>{p.name}</b>
                    <ArrowUpRight className="flip-rtl" size={14} strokeWidth={2} aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
      <p className="hire-foot">{t(ui.hire.resume)}</p>
    </aside>
  );
}

/** Invitation to the project brief, for clients rather than recruiters. */
function BriefCta(): JSX.Element {
  const { t } = useLang();
  return (
    <button type="button" className="brief-cta" onClick={openBrief}>
      <span className="brief-cta-icon" aria-hidden>
        <FilePenLine size={20} strokeWidth={1.9} />
      </span>
      <span className="brief-cta-text">
        <b>{t(briefUi.cta)}</b>
        <span>{t(briefUi.ctaHint)}</span>
      </span>
      <ArrowUpRight className="flip-rtl" size={18} strokeWidth={2} aria-hidden />
    </button>
  );
}

export function Contact(): JSX.Element {
  const { t } = useLang();
  const cta = useMagnetic<HTMLAnchorElement>();
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="contact-grid">
        <div className="contact-main">
          <SectionHead
            id="contact-title"
            note={ui.notes.findMe}
            title={ui.section.contact}
            sub={ui.section.contactSub}
            sticker={<Sticker name="peace-hand" size={78} rot={12} drift={-18} />}
          />
          <CopyEmail big />
          <a ref={cta} className="btn btn-primary" href={`mailto:${identity.email}`}>
            <Mail size={17} strokeWidth={1.9} aria-hidden />
            {t(ui.writeToMe)}
          </a>
          <BriefCta />
          <HireCard />
        </div>
        <div className="contact-socials">
          <Sticker name="globe" size={84} rot={-10} className="stk-socials" drift={20} delay={150} float />
          <h3 className="sub-title" data-reveal="up">
            {t(ui.section.socials)}
          </h3>
          <ul className="socials">
            {socials.map((s, k) => (
              <li key={s.id} data-reveal="up" style={{ '--k': k } as CSSProperties}>
                <SocialTile s={s} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ── Footer ───────────────────────────────────────────────────────────── */

const KANZ_URL = projects.find((p) => p.id === 'kanz')?.url;

/** The page's sections, top floor first: the stops on the way up. */
const FLOORS = [ui.nav.about, ui.nav.work, ui.nav.security, ui.nav.log, ui.nav.stack, ui.nav.contact];

/**
 * Back to top as a lift: the emoji waits on the bottom floor, climbs a little
 * when you reach for it, and rides to the top as the page does.
 */
function BackToTop(): JSX.Element {
  const { t } = useLang();
  const [riding, setRiding] = useState(false);

  useEffect(() => {
    if (!riding) return;
    const id = window.setTimeout(() => setRiding(false), 2600);
    return () => window.clearTimeout(id);
  }, [riding]);

  return (
    <a
      href="#top"
      className="lift"
      data-riding={riding || undefined}
      onClick={(e) => {
        e.preventDefault();
        setRiding(true);
        // Let the lift leave the floor before the page follows it.
        window.setTimeout(() => scrollToId('top'), prefersReducedMotion() ? 0 : 420);
      }}
    >
      <span className="lift-title">
        <span className="lift-go" aria-hidden>
          <ArrowUp size={24} strokeWidth={2.4} />
        </span>
        {t(ui.footer.top)}
      </span>
      <span className="lift-shaft" aria-hidden>
        <span className="lift-cable" />
        {FLOORS.map((floor, k) => (
          <span key={floor.en} className="lift-floor mono" style={{ '--at': (k + 1) / FLOORS.length } as CSSProperties}>
            {t(floor)}
          </span>
        ))}
        <span className="lift-car">
          <Avatar size={64} />
        </span>
      </span>
    </a>
  );
}

/** The sign-off: the year on a lime tag, the rest in poster type lit by the cursor. */
function SignOff(): JSX.Element {
  const { t } = useLang();
  const words = useRef<HTMLSpanElement>(null);
  const light = (e: PointerEvent<HTMLElement>): void => {
    const el = words.current;
    if (!el || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--sx', `${(e.clientX - r.left).toFixed(0)}px`);
    el.style.setProperty('--sy', `${(e.clientY - r.top).toFixed(0)}px`);
  };
  return (
    <div className="signoff" onPointerMove={light}>
      <p className="signoff-line">
        <span className="signoff-year" dir="ltr" suppressHydrationWarning>
          © {new Date().getFullYear()}
        </span>{' '}
        <span ref={words} className="signoff-words">
          {t(ui.footer.rights)}
        </span>
      </p>
      <p className="signoff-credit">
        {t(ui.footer.stickers)}{' '}
        <a href="https://stickitupx.vercel.app/stickers" target="_blank" rel="noopener noreferrer" dir="ltr">
          Stick It Up
        </a>
      </p>
    </div>
  );
}

export function Footer(): JSX.Element {
  const { t } = useLang();
  return (
    <footer className="footer">
      <SignalField variant="footer" />

      <div className="footer-deck">
        <aside className="footer-cta" aria-labelledby="footer-cta-title">
          <Sticker name="star" size={84} rot={14} className="stk-cta" drift={-10} delay={200} />
          <p className="footer-cta-kicker mono">{t(ui.footer.ctaKicker)}</p>
          <p id="footer-cta-title" className="footer-cta-title">
            {t(ui.footer.ctaTitle)}
          </p>
          <a className="footer-cta-btn" href={`mailto:${identity.email}`}>
            {t(ui.footer.ctaButton)}
            <ArrowUpRight className="flip-rtl" size={20} strokeWidth={2} aria-hidden />
          </a>
        </aside>

        <div className="footer-main">
          <div className="footer-id">
            <div className="footer-brand">
              <Avatar size={76} />
              <p className="footer-name">{t(identity.nameLocal)}</p>
            </div>
            <Signature />
            <nav className="footer-links" aria-label={t(ui.footer.links)}>
              <ul>
                <li>
                  <span className="footer-link is-locked">
                    {t(ui.footer.resume)}
                    <Status>{t(ui.status.soon)}</Status>
                  </span>
                </li>
                {KANZ_URL ? (
                  <li>
                    <a className="footer-link" href={KANZ_URL} target="_blank" rel="noopener noreferrer">
                      Kanz
                      <ArrowUpRight className="flip-rtl" size={15} strokeWidth={2} aria-hidden />
                    </a>
                  </li>
                ) : null}
                <li>
                  <a className="footer-link" href={`mailto:${identity.email}`}>
                    {t(ui.footer.email)}
                    <ArrowUpRight className="flip-rtl" size={15} strokeWidth={2} aria-hidden />
                  </a>
                </li>
                <li>
                  <a
                    className="footer-link"
                    href="#brief"
                    onClick={(e) => {
                      e.preventDefault();
                      openBrief();
                    }}
                  >
                    {t(briefUi.menu)}
                    <ArrowUpRight className="flip-rtl" size={15} strokeWidth={2} aria-hidden />
                  </a>
                </li>
              </ul>
            </nav>
          </div>
          <BackToTop />
        </div>
      </div>

      <SignOff />
    </footer>
  );
}
