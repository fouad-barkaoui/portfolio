/** Size of the chip on the board, as a share of the screen; matches the chip-out keyframes in index.css. */
const CHIP = 0.4;
/** Distance between pins: the page's own dot grid. */
const PITCH = 26;
const INK = '#06070b';
const LIME = '#e4f222';

/** Moments on the opening's clock, in ms. */
const SHOW = 2400;
const ROUTE = 2850;
const DATA = 3300;

type Point = readonly [number, number];

interface Trace {
  points: Point[];
  length: number;
  /** Ends on a via instead of running off the screen. */
  via: boolean;
  delay: number;
}

interface Part {
  x: number;
  y: number;
  label: string;
}

const clamp = (n: number): number => Math.min(1, Math.max(0, n));
const easeOut = (n: number): number => 1 - (1 - n) ** 3;

/** Same layout on every visit, without Math.random. */
const noise = (n: number): number => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

/**
 * Traces for one side of the chip. They leave the pins straight, fan out at
 * 45° and run on. The outer ones turn first, so none of them ever cross.
 * `along` is half the side, `out` half the chip across it, `reach` the
 * distance to the edge of the screen.
 */
function routeSide(along: number, out: number, reach: number, place: (a: number, o: number) => Point, seed: number): Trace[] {
  const n = Math.max(1, Math.floor((along - PITCH * 0.7) / PITCH));
  const traces: Trace[] = [];
  for (let i = -n; i <= n; i++) {
    const rank = Math.abs(i);
    const a = i * PITCH;
    const turn = out + 26 + (n - rank) * 9;
    const shift = rank * 15;
    const r = noise(seed + i * 3.7);
    const via = r < 0.42;
    const end = Math.max(turn + shift + 14, via ? turn + shift + 20 + r * 2 * (reach - out) : reach + 60);
    const points = [place(a, out), place(a, turn), place(a + Math.sign(i) * shift, turn + shift), place(a + Math.sign(i) * shift, end)];
    let length = 0;
    for (let k = 1; k < points.length; k++) length += Math.hypot(points[k]![0] - points[k - 1]![0], points[k]![1] - points[k - 1]![1]);
    traces.push({ points, length, via, delay: r * 180 });
  }
  return traces;
}

/** Draws the stretch of a trace between two distances from its pin. */
function stroke(ctx: CanvasRenderingContext2D, t: Trace, from: number, to: number): void {
  if (to <= from) return;
  ctx.beginPath();
  let walked = 0;
  let started = false;
  for (let k = 1; k < t.points.length; k++) {
    const [ax, ay] = t.points[k - 1]!;
    const [bx, by] = t.points[k]!;
    const len = Math.hypot(bx - ax, by - ay);
    const a = Math.max(from, walked);
    const b = Math.min(to, walked + len);
    if (len > 0 && b > a) {
      const at = (d: number): Point => [ax + ((bx - ax) * (d - walked)) / len, ay + ((by - ay) * (d - walked)) / len];
      if (!started) ctx.moveTo(...at(a));
      started = true;
      ctx.lineTo(...at(b));
    }
    walked += len;
  }
  ctx.stroke();
}

/**
 * The circuit board behind the chip. It reads the chip's scale from CSS each
 * frame and draws at the same zoom, so the two move as one camera.
 */
export function drawBoard(host: HTMLElement, die: HTMLElement, now: () => number, endMs: number): void {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.className = 'opening-board';
  host.prepend(canvas);

  let w = 0;
  let h = 0;
  let dpr = 1;
  let traces: Trace[] = [];
  let pins: { p: Point; flat: boolean }[] = [];
  let parts: Part[] = [];

  const layout = (): void => {
    w = host.clientWidth;
    h = host.clientHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const hw = (w * CHIP) / 2;
    const hh = (h * CHIP) / 2;
    const sides = [
      routeSide(hw, hh, h / 2, (a, o) => [a, -o], 1),
      routeSide(hw, hh, h / 2, (a, o) => [a, o], 40),
      routeSide(hh, hw, w / 2, (a, o) => [-o, a], 80),
      routeSide(hh, hw, w / 2, (a, o) => [o, a], 120),
    ];
    traces = sides.flat();
    pins = sides.flatMap((s, k) => s.map((t) => ({ p: t.points[0]!, flat: k > 1 })));
    // The corners stay clear of traces: room for the projects, as parts.
    const x = w / 2 - 118;
    const y = h / 2 - 72;
    parts =
      w >= 1000 && h >= 640
        ? [
            { x: -x, y: -y, label: 'Casefile' },
            { x, y: -y, label: 'Kanz' },
            { x: -x, y, label: 'Sentinel Ops' },
            { x, y, label: 'Prompt Engine' },
          ]
        : [];
  };

  const paint = (t: number): void => {
    const zoom = (parseFloat(getComputedStyle(die).scale) || 1) / CHIP;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = LIME;
    ctx.fillRect(0, 0, w, h);
    ctx.translate(w / 2, h / 2);
    ctx.scale(zoom, zoom);

    // Drill holes on the same grid as the page's dots.
    ctx.fillStyle = 'rgb(6 7 11 / 0.16)';
    const cols = Math.ceil(w / 2 / zoom / PITCH);
    const rows = Math.ceil(h / 2 / zoom / PITCH);
    for (let i = -cols; i <= cols; i++) for (let j = -rows; j <= rows; j++) ctx.fillRect(i * PITCH - 1, j * PITCH - 1, 2, 2);

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const tr of traces) {
      const g = easeOut(clamp((t - ROUTE - tr.delay) / 620));
      if (g <= 0) continue;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;
      stroke(ctx, tr, 0, tr.length * g);
      if (tr.via && g > 0.96) {
        const [x, y] = tr.points[3]!;
        ctx.beginPath();
        ctx.arc(x, y, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = LIME;
        ctx.fill();
        ctx.stroke();
      }
      // Data on its way into the chip.
      const d = clamp((t - DATA - tr.delay * 1.6) / 560);
      if (d > 0 && d < 1) {
        const head = tr.length * (1 - d * d);
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 5;
        stroke(ctx, tr, Math.max(0, head - 46), head);
      }
    }

    ctx.fillStyle = INK;
    for (const { p, flat } of pins) {
      const [x, y] = p;
      if (flat) ctx.fillRect(x - 13, y - 5, 26, 10);
      else ctx.fillRect(x - 5, y - 13, 10, 26);
    }

    ctx.font = "600 15px 'Source Sans 3 Variable', system-ui, sans-serif";
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    parts.forEach((part, k) => {
      const g = easeOut(clamp((t - ROUTE - 120 - k * 70) / 360));
      if (g <= 0) return;
      ctx.save();
      ctx.translate(part.x, part.y);
      ctx.scale(g, g);
      ctx.fillStyle = INK;
      for (let i = -2; i <= 2; i++) ctx.fillRect(i * 26 - 4, -34, 8, 68);
      ctx.beginPath();
      ctx.roundRect(-72, -26, 144, 52, 6);
      ctx.fill();
      ctx.fillStyle = LIME;
      ctx.fillText(part.label, 0, 1);
      ctx.restore();
    });
  };

  layout();
  window.addEventListener('resize', layout, { passive: true });
  const tick = (): void => {
    const t = now();
    if (t >= endMs + 200) {
      window.removeEventListener('resize', layout);
      canvas.remove();
      return;
    }
    // Hidden behind the chip until the camera moves.
    if (t >= SHOW) paint(t);
    requestAnimationFrame(tick);
  };
  tick();
}
