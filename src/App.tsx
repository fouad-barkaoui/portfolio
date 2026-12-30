import { lazy, Suspense, useEffect, useState } from 'react';
import { ui } from '@/content/content';
import { LanguageProvider, useLang } from '@/lib/i18n';
import { startSmoothScroll } from '@/lib/scroll';
import { About } from './components/About';
import { Contact, Footer, Motto, SoonPanels } from './components/Closing';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Hatch, Rule } from './components/primitives';
import { LearningLog } from './components/LearningLog';
import { Projects } from './components/Projects';
import { ScrollIndex } from './components/ScrollIndex';
import { SecurityCorner } from './components/SecurityCorner';
import { Sheet } from './components/Sheet';
import { Tape } from './components/Tape';
import type { Point } from './components/Story';
import { Wipe } from './components/Wipe';
import { BuiltWith, Stack } from './components/Stack';

const BriefForm = lazy(() => import('./components/BriefForm'));
const Story = lazy(() => import('./components/Story'));

/** Mounts the story book on demand (header button, menu, or a #story link). */
function StoryHost(): JSX.Element | null {
  const [from, setFrom] = useState<{ at: Point | null } | null>(null);
  useEffect(() => {
    const show = (e: Event): void => setFrom({ at: (e as CustomEvent<Point | null>).detail });
    const onHash = (): void => {
      if (window.location.hash === '#story') setFrom({ at: null });
    };
    onHash();
    window.addEventListener('fb:story', show);
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('fb:story', show);
      window.removeEventListener('hashchange', onHash);
    };
  }, []);
  if (!from) return null;
  return (
    <Suspense fallback={null}>
      <Story
        origin={from.at}
        onClose={() => {
          setFrom(null);
          if (window.location.hash === '#story') history.replaceState(null, '', window.location.pathname + window.location.search);
        }}
      />
    </Suspense>
  );
}

/** Mounts the project brief on demand (menu, buttons, or a #brief link). */
function BriefHost(): JSX.Element | null {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const show = (): void => setOpen(true);
    if (window.location.hash === '#brief') show();
    const onHash = (): void => {
      if (window.location.hash === '#brief') show();
    };
    window.addEventListener('fb:brief', show);
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('fb:brief', show);
      window.removeEventListener('hashchange', onHash);
    };
  }, []);
  if (!open) return null;
  return (
    <Suspense fallback={null}>
      <BriefForm
        onClose={() => {
          setOpen(false);
          if (window.location.hash === '#brief') history.replaceState(null, '', window.location.pathname + window.location.search);
        }}
      />
    </Suspense>
  );
}

function Page(): JSX.Element {
  const { t } = useLang();

  useEffect(() => {
    let stop: (() => void) | undefined;
    void startSmoothScroll().then((s) => (stop = s));
    return () => stop?.();
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        {t(ui.skip)}
      </a>
      <Header />
      <ScrollIndex />
      <Wipe />
      <BriefHost />
      <StoryHost />
      <main id="main" className="page">
        <div className="frame hero-frame">
          <Hero />
        </div>
        <Sheet tone="raised">
          <About />
        </Sheet>
        <Sheet>
          <Projects />
        </Sheet>
        <Sheet tone="raised">
          <Tape variant="roles" />
          <SecurityCorner />
        </Sheet>
        <Sheet>
          <LearningLog />
          <Hatch />
          <Stack />
          <Hatch />
          <BuiltWith />
          <Hatch />
          <SoonPanels />
        </Sheet>
        <Sheet tone="lime">
          <Motto />
        </Sheet>
        <Sheet tone="raised">
          <Contact />
          <Rule />
          <Footer />
        </Sheet>
      </main>
    </>
  );
}

export function App(): JSX.Element {
  return (
    <LanguageProvider>
      <Page />
    </LanguageProvider>
  );
}
