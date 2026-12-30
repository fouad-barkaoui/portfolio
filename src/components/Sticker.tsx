import { useEffect, useRef, type CSSProperties } from 'react';
import branch from '@/assets/iso/branch.svg?url';
import browser from '@/assets/iso/browser.svg?url';
import cloud from '@/assets/iso/cloud.svg?url';
import code from '@/assets/iso/code.svg?url';
import database from '@/assets/iso/database.svg?url';
import deploy from '@/assets/iso/deploy.svg?url';
import devices from '@/assets/iso/devices.svg?url';
import growth from '@/assets/iso/growth.svg?url';
import layers from '@/assets/iso/layers.svg?url';
import lock from '@/assets/iso/lock.svg?url';
import mail from '@/assets/iso/mail.svg?url';
import server from '@/assets/iso/server.svg?url';
import shield from '@/assets/iso/shield.svg?url';
import { finePointer, prefersReducedMotion } from '@/lib/motion';

/**
 * Isometric 3D drawings of IT things, free stills from Overflow Design in the
 * site's colours (see src/assets/iso/LICENSE.md). Self-hosted, so the CSP's
 * img-src 'self' holds. Width and height are the files' own, for layout.
 */
export const STICKERS = {
  branch: { src: branch, w: 400, h: 331 },
  browser: { src: browser, w: 364, h: 400 },
  cloud: { src: cloud, w: 400, h: 246 },
  code: { src: code, w: 400, h: 280 },
  database: { src: database, w: 301, h: 400 },
  deploy: { src: deploy, w: 231, h: 400 },
  devices: { src: devices, w: 348, h: 400 },
  growth: { src: growth, w: 400, h: 258 },
  layers: { src: layers, w: 400, h: 325 },
  lock: { src: lock, w: 400, h: 373 },
  mail: { src: mail, w: 337, h: 400 },
  server: { src: server, w: 377, h: 400 },
  shield: { src: shield, w: 278, h: 400 },
} as const;

export type StickerName = keyof typeof STICKERS;

interface StickerProps {
  name: StickerName;
  /** Width in px on wide screens (phones get about two thirds). */
  size: number;
  /** Resting angle in degrees. */
  rot?: number;
  /** Placement class from index.css (`stk-…`). */
  className?: string;
  /** Gentle idle bob. */
  float?: boolean;
  /** Scroll parallax distance in px (negative drifts the other way). */
  drift?: number;
  /** Extra delay before it slaps on, in ms. */
  delay?: number;
  /** Part of the hero intro instead of a scroll reveal. */
  intro?: boolean;
}

/** How far the pointer must travel before a press becomes a drag. */
const DRAG_SLOP = 4;

/**
 * A sticker slapped onto the page. It lands with a little overshoot when it
 * scrolls in, lifts and tilts toward the cursor with a soft sheen, and with a
 * mouse it can be peeled off and stuck somewhere else in its section (double
 * click puts it back). A tap or click without moving gives it a wiggle.
 * Decorative only: hidden from assistive tech and never focusable.
 */
export function Sticker({ name, size, rot = 0, className, float = false, drift = 22, delay = 0, intro = false }: StickerProps): JSX.Element {
  const body = useRef<HTMLSpanElement>(null);
  const s = STICKERS[name];

  useEffect(() => {
    const el = body.current;
    if (!el) return;
    const still = prefersReducedMotion();
    const mouse = finePointer();
    let frame = 0;
    let wiggleTimer = 0;
    let offset = { x: 0, y: 0 };
    let press: { x: number; y: number; id: number; dragging: boolean; min: DOMPoint; max: DOMPoint } | null = null;

    const setTilt = (e: PointerEvent): void => {
      if (still || !mouse) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--rx', `${(-py * 18).toFixed(1)}deg`);
        el.style.setProperty('--ry', `${(px * 22).toFixed(1)}deg`);
        el.style.setProperty('--gx', `${((px + 0.5) * 100).toFixed(0)}%`);
      });
    };
    const clearTilt = (): void => {
      cancelAnimationFrame(frame);
      el.style.removeProperty('--rx');
      el.style.removeProperty('--ry');
    };

    const wiggle = (): void => {
      el.removeAttribute('data-state');
      // Restart the keyframes even when clicked again mid-wiggle.
      void el.offsetWidth;
      el.setAttribute('data-state', 'wiggle');
      window.clearTimeout(wiggleTimer);
      wiggleTimer = window.setTimeout(() => el.removeAttribute('data-state'), 700);
    };

    const down = (e: PointerEvent): void => {
      if (!mouse || e.button !== 0) return;
      // Stay inside the section the sticker belongs to (sections clip their paint).
      const host = el.closest('.section, .hero, .motto-wrap, .footer') ?? document.body;
      const h = host.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      press = {
        x: e.clientX,
        y: e.clientY,
        id: e.pointerId,
        dragging: false,
        min: new DOMPoint(offset.x + (h.left - r.left) + 4, offset.y + (h.top - r.top) + 4),
        max: new DOMPoint(offset.x + (h.right - r.right) - 4, offset.y + (h.bottom - r.bottom) - 4),
      };
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent): void => {
      if (!press || e.pointerId !== press.id) {
        setTilt(e);
        return;
      }
      const dx = e.clientX - press.x;
      const dy = e.clientY - press.y;
      if (!press.dragging) {
        if (Math.hypot(dx, dy) < DRAG_SLOP) return;
        press.dragging = true;
        clearTilt();
        el.setAttribute('data-state', 'lift');
        el.closest('.sticker')?.setAttribute('data-active', '');
      }
      const x = Math.min(press.max.x, Math.max(press.min.x, offset.x + dx));
      const y = Math.min(press.max.y, Math.max(press.min.y, offset.y + dy));
      el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    };
    const up = (e: PointerEvent): void => {
      if (!press || e.pointerId !== press.id) return;
      const p = press;
      press = null;
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      if (!p.dragging) {
        wiggle();
        return;
      }
      offset = {
        x: Math.min(p.max.x, Math.max(p.min.x, offset.x + e.clientX - p.x)),
        y: Math.min(p.max.y, Math.max(p.min.y, offset.y + e.clientY - p.y)),
      };
      el.setAttribute('data-state', 'drop');
      el.closest('.sticker')?.removeAttribute('data-active');
      el.closest('.sticker')?.setAttribute('data-moved', '');
      window.clearTimeout(wiggleTimer);
      wiggleTimer = window.setTimeout(() => el.removeAttribute('data-state'), 450);
    };
    const reset = (): void => {
      if (!mouse) return;
      offset = { x: 0, y: 0 };
      el.style.translate = '';
      el.setAttribute('data-state', 'home');
      window.clearTimeout(wiggleTimer);
      wiggleTimer = window.setTimeout(() => el.removeAttribute('data-state'), 600);
    };
    // Touch and pen: a tap wiggles; scrolling stays the page's.
    const tap = (): void => {
      if (!mouse) wiggle();
    };

    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('pointerleave', clearTilt);
    el.addEventListener('dblclick', reset);
    el.addEventListener('click', tap);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(wiggleTimer);
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      el.removeEventListener('pointerleave', clearTilt);
      el.removeEventListener('dblclick', reset);
      el.removeEventListener('click', tap);
    };
  }, []);

  const style = {
    '--w': `${size}px`,
    '--rot': `${rot}deg`,
    '--drift': `${drift}px`,
    '--d': `${delay}ms`,
    '--mask': `url("${s.src}")`,
  } as CSSProperties;

  return (
    <span className={className ? `sticker ${className}` : 'sticker'} style={style} data-float={float || undefined} aria-hidden>
      <span className="sticker-float">
        <span ref={body} className="sticker-body" data-reveal={intro ? undefined : 'slap'} data-intro={intro ? 'sticker' : undefined}>
          <img src={s.src} width={s.w} height={s.h} alt="" draggable={false} loading={intro ? 'eager' : 'lazy'} decoding="async" />
          <span className="sticker-gloss" />
        </span>
      </span>
    </span>
  );
}
