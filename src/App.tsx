import React, { useCallback, useEffect, useState } from 'react';
import { TopNav } from './components/portfolio/TopNav';
import { HomeView } from './components/portfolio/HomeView';
import { AboutView } from './components/portfolio/AboutView';
import { WorkView } from './components/portfolio/WorkView';
import { ContactView } from './components/portfolio/ContactView';
import { CaseStudyView } from './components/portfolio/CaseStudyView';
import { ResumeView } from './components/portfolio/ResumeView';
import { Footer } from './components/portfolio/Footer';
import { Dock } from './components/portfolio/Dock';
import { caseStudies } from './data/princePortfolioData';

declare global {
  interface Window {
    Lenis?: new (opts: { lerp: number; wheelMultiplier: number; smoothWheel: boolean }) => {
      raf: (t: number) => void;
      resize: () => void;
      scrollTo: (target: number | Element, opts?: object) => void;
    };
    __lenis?: {
      raf: (t: number) => void;
      resize: () => void;
      scrollTo: (target: number | Element, opts?: object) => void;
    };
  }
}

function resolveViewFromHash(hash: string): string {
  const clean = hash.replace(/^#\/?/, '').split('/')[0].trim().toLowerCase();
  if (!clean || clean === 'home') return 'home';
  if (['about', 'work', 'contact', 'resume'].includes(clean)) return clean;
  if (caseStudies.some((c) => c.slug === clean)) return clean;
  return 'home';
}

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<string>(() => resolveViewFromHash(window.location.hash));

  // Initialize Lenis smooth scroll once
  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rm || !window.Lenis) return;
    const lenis = new window.Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true });
    window.__lenis = lenis;
    let rafId = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Sync view on hashchange / popstate
  useEffect(() => {
    const sync = () => {
      const next = resolveViewFromHash(window.location.hash);
      setCurrentView(next);
    };
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  const navigate = useCallback((hash: string) => {
    const normalized = hash.startsWith('#') ? hash : `#/${hash}`;
    const next = resolveViewFromHash(normalized);
    if (window.location.hash !== normalized) {
      try {
        window.history.pushState(null, '', normalized);
      } catch {
        window.location.hash = normalized;
      }
    }
    setCurrentView(next);
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
      window.__lenis.resize();
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
    window.dispatchEvent(new Event('scroll'));
  }, []);

  const activeCaseStudy = caseStudies.find((c) => c.slug === currentView);

  return (
    <>
      <TopNav currentView={currentView} onNavigate={navigate} />

      {currentView === 'home' && <HomeView onNavigate={navigate} />}
      {currentView === 'about' && <AboutView onNavigate={navigate} />}
      {currentView === 'work' && <WorkView onNavigate={navigate} />}
      {currentView === 'contact' && <ContactView />}
      {currentView === 'resume' && <ResumeView onNavigate={navigate} />}
      {activeCaseStudy && <CaseStudyView study={activeCaseStudy} onNavigate={navigate} />}

      <Footer />
      <Dock currentView={currentView} onNavigate={navigate} />
    </>
  );
};

export default App;
