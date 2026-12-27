import { useEffect, useState } from 'react';
import type { Lang } from '@/content/content';
import type { ui } from '@/content/content';

/** Arabic counted noun: 1, 2, 3–10, 11+. */
function arUnit(n: number, one: string, two: string, few: string, many: string): string {
  if (n === 1) return one;
  if (n === 2) return two;
  const tens = n % 100;
  return tens >= 3 && tens <= 10 ? `${n} ${few}` : `${n} ${many}`;
}

export function greetingFor(hour: number): keyof typeof ui.greeting {
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 18) return 'afternoon';
  return 'evening';
}

/**
 * The visitor's clock, ticking every 20 s. `null` until mounted, so the
 * prerendered HTML and the first client render agree.
 */
export function useNow(intervalMs = 20_000): Date | null {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}

/** "09.2026" from "2026-09". */
export function formatMonth(start: string): string {
  const [y, m] = start.split('-');
  return `${m}.${y}`;
}

/** Calendar months from `start` (YYYY-MM) to now, at least 1 — "1m", "1y 2m". */
export function formatDuration(start: string, now: Date, lang: Lang): string {
  const [y, m] = start.split('-').map(Number) as [number, number];
  const months = Math.max(1, (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m));
  const years = Math.floor(months / 12);
  const rest = months % 12;
  if (lang === 'en') return [years ? `${years}y` : '', rest ? `${rest}m` : ''].filter(Boolean).join(' ');
  const ys = years ? arUnit(years, 'سنة', 'سنتان', 'سنوات', 'سنة') : '';
  const ms = rest ? arUnit(rest, 'شهر', 'شهران', 'أشهر', 'شهرًا') : '';
  return ys && ms ? `${ys} و${ms}` : ys || ms;
}
