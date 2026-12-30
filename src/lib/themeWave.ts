import { prefersReducedMotion } from './motion';
import type { Theme } from './theme';

/** Sunrise is a touch slower than nightfall. */
const DURATION: Record<Theme, number> = { light: 1150, dark: 1000 };
const EASE = 'cubic-bezier(0.62, 0.02, 0.22, 1)';
/** The page's own dot grid (body background in index.css). */
const GRID = 26;
/** How far behind the edge the grid keeps glowing, in px. */
const TRAIL = 210;

let busy = false;

interface Wave {
  frame: (r: number, fade: number) => void;
  remove: () => void;
}

/**
 * The glowing edge: a rim of light plus the page's grid dots, which swell as
 * the edge crosses them and die down behind it. It is a real element with its
 * own view-transition name, so it is drawn live above both snapshots.
 */
function createWave(x: number, y: number, to: Theme): Wave {
  const canvas = document.createElement('canvas');
  canvas.className = 'theme-wave';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const dpr = Math.min(1.5, window.devicePixelRatio || 1);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx?.scale(dpr, dpr);
  const oy = 1 - (window.scrollY % GRID);
  // Which side of the edge the wave has already crossed.
  const behind = to === 'light' ? 1 : -1;

  return {
    frame: (r, fade) => {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      if (fade <= 0) return;

      for (let gy = oy; gy < h + GRID; gy += GRID) {
        for (let gx = 1; gx < w + GRID; gx += GRID) {
          const dx = gx - x;
          const dy = gy - y;
          const d = Math.hypot(dx, dy) || 1;
          const past = (r - d) * behind;
          if (past < -46 || past > TRAIL) continue;
          const k = past < 0 ? 1 + past / 46 : (1 - past / TRAIL) ** 2;
          // Dots are nudged along with the wave, then settle back.
          const push = (k * 9 * behind) / d;
          ctx.globalAlpha = Math.min(1, k * 1.15) * fade;
          // Lime reads on the night side; on paper it needs a deeper amber.
          ctx.fillStyle = d < r ? '#f0a800' : '#e4f222';
          ctx.beginPath();
          ctx.arc(gx + dx * push, gy + dy * push, 0.8 + k * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (r > 1) {
        // One soft falloff on both sides of a hot, thin rim.
        const inner = Math.max(0, r - 90);
        const outer = r + 80;
        const rim = (r - inner) / (outer - inner);
        const at = (px: number): number => Math.min(1, Math.max(0, rim + px / (outer - inner)));
        const glow = ctx.createRadialGradient(x, y, inner, x, y, outer);
        glow.addColorStop(0, 'rgb(255 190 40 / 0)');
        glow.addColorStop(at(-34), 'rgb(255 196 46 / 0.16)');
        glow.addColorStop(at(-7), 'rgb(255 214 60 / 0.6)');
        glow.addColorStop(at(-1.5), '#fffbe0');
        glow.addColorStop(at(1.5), '#fffbe0');
        glow.addColorStop(at(7), 'rgb(241 234 58 / 0.62)');
        glow.addColorStop(at(26), 'rgb(255 176 0 / 0.2)');
        glow.addColorStop(at(50), 'rgb(255 150 0 / 0.06)');
        glow.addColorStop(1, 'rgb(255 150 0 / 0)');
        ctx.globalAlpha = fade;
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, outer, 0, Math.PI * 2);
        ctx.arc(x, y, inner, 0, Math.PI * 2, true);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    },
    remove: () => canvas.remove(),
  };
}

/**
 * Switches theme as light would. To light: a sunrise bursts out of the button
 * and crosses the page. To dark: night closes in from the edges and the last
 * of the light is drawn back into the button. Without View Transitions, or
 * with reduced motion, `apply` just runs.
 */
export async function sweepTheme(from: Element, to: Theme, apply: () => void): Promise<void> {
  if (typeof document.startViewTransition !== 'function' || prefersReducedMotion() || document.hidden) {
    apply();
    return;
  }
  if (busy) return;
  busy = true;

  const root = document.documentElement;
  const box = from.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const reach = Math.ceil(Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))) + 30;

  let wave: Wave | undefined;
  let raf = 0;
  let sweep: Animation | undefined;
  root.dataset.sweep = to;
  try {
    const transition = document.startViewTransition(() => {
      apply();
      wave = createWave(x, y, to);
    });
    await transition.ready;

    const small = `circle(0px at ${x}px ${y}px)`;
    const full = `circle(${reach}px at ${x}px ${y}px)`;
    // Dawn opens the new page; dusk closes the old one, which lies on top.
    sweep = root.animate(
      { clipPath: to === 'light' ? [small, full] : [full, small] },
      { duration: DURATION[to], easing: EASE, fill: 'both', pseudoElement: to === 'light' ? '::view-transition-new(root)' : '::view-transition-old(root)' },
    );
    const draw = (): void => {
      const p = sweep?.effect?.getComputedTiming().progress ?? 1;
      const r = reach * (to === 'light' ? p : 1 - p);
      wave?.frame(r, Math.min(1, (1 - p) * 9, p * 14));
      raf = requestAnimationFrame(draw);
    };
    draw();
    await transition.finished;
  } catch {
    /* skipped by the browser (tab hidden, resized): the theme is already set */
  } finally {
    cancelAnimationFrame(raf);
    // It would otherwise stay on <html> and clip the next switch.
    sweep?.cancel();
    wave?.remove();
    delete root.dataset.sweep;
    busy = false;
  }
}
