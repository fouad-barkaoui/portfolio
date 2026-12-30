import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { sweepTheme } from './themeWave';

export type Theme = 'dark' | 'light';
const STORAGE_KEY = 'fb.theme';

function current(): Theme {
  if (typeof document === 'undefined') return 'dark';
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function applyTheme(theme: Theme): void {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#fbfbfa' : '#06070b');
}

/** Dark by default; the pre-paint script in index.html applies a saved choice. */
export function useTheme(): { theme: Theme; shown: Theme; toggle: (from: Element) => void } {
  const [theme, setTheme] = useState<Theme>(current);
  // The prerendered page is dark, so the first client render must match it;
  // anything drawn from the saved theme waits until after hydration.
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  useEffect(() => {
    applyTheme(theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const toggle = useCallback((from: Element) => {
    const next: Theme = current() === 'dark' ? 'light' : 'dark';
    // The browser photographs the page right after this runs, so it all has
    // to be in the DOM before it returns.
    void sweepTheme(from, next, () => {
      applyTheme(next);
      flushSync(() => setTheme(next));
    });
  }, []);
  return { theme, shown: hydrated ? theme : 'dark', toggle };
}
