import React, { useCallback, useEffect, useState } from 'react';
import { TopNav } from './components/portfolio/TopNav';
import { HomeView } from './components/portfolio/HomeView';
import { AboutView } from './components/portfolio/AboutView';
import { WorkView } from './components/portfolio/WorkView';
import { ContactView } from './components/portfolio/ContactView';
import { CaseStudyView } from './components/portfolio/CaseStudyView';
import { ResumeView } from './components/portfolio/ResumeView';
import { ServiceView } from './components/portfolio/ServiceView';
import { ServicesHubView } from './components/portfolio/ServicesHubView';
import { ArticlesView } from './components/portfolio/ArticlesView';
import { LegalView } from './components/portfolio/LegalView';
import { PrinceToolView } from './components/portfolio/PrinceToolView';
import { PrinceGuideCompareView } from './components/portfolio/PrinceGuideCompareView';
import { Footer } from './components/portfolio/Footer';
import { Dock } from './components/portfolio/Dock';
import { caseStudies } from './data/princePortfolioData';
import { princeArticles } from './data/princeArticlesData';
import {
  princeArchitectureGuide,
  princeComparisonPage,
  princeRolePages,
  princeServicePages,
} from './data/seoServicesData';
import { normalizeRouteTarget, withBase } from './utils/routing';
import { applyPrinceSeo } from './utils/seoHead';
import { captureUtmParams, trackEvent } from './utils/analytics';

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

function resolveInitialRoute(): string {
  if (typeof window === 'undefined') return '/';
  if (window.location.hash && window.location.hash.startsWith('#/')) {
    return normalizeRouteTarget(window.location.hash);
  }
  return normalizeRouteTarget(window.location.pathname);
}

export const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<string>(() => resolveInitialRoute());

  useEffect(() => {
    captureUtmParams();
    if (window.location.hash && window.location.hash.startsWith('#/')) {
      const clean = normalizeRouteTarget(window.location.hash);
      window.history.replaceState(null, '', withBase(clean));
    }
  }, []);

  useEffect(() => {
    applyPrinceSeo(currentRoute);
    trackEvent('page_view_virtual', { path: currentRoute });
  }, [currentRoute]);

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

  useEffect(() => {
    const sync = () => {
      setCurrentRoute(resolveInitialRoute());
    };
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  const navigate = useCallback((target: string) => {
    const nextRoute = normalizeRouteTarget(target);
    const nextUrl = withBase(nextRoute);
    if (window.location.pathname !== nextUrl || window.location.hash) {
      window.history.pushState(null, '', nextUrl);
    }
    setCurrentRoute(nextRoute);
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
      window.__lenis.resize();
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
    window.dispatchEvent(new Event('scroll'));
  }, []);

  const currentViewKey =
    currentRoute === '/'
      ? 'home'
      : currentRoute.startsWith('/work/')
      ? currentRoute.slice('/work/'.length)
      : currentRoute.slice(1);

  const activeCaseStudy = caseStudies.find((c) => `/work/${c.slug}` === currentRoute);
  const activeService = princeServicePages.find((s) => `/services/${s.slug}` === currentRoute);
  const activeArticle = princeArticles.find((ar) => `/blog/${ar.slug}` === currentRoute);
  const isTool = currentRoute === '/tools/ai-mvp-roi-estimator';
  const isGuide = currentRoute === `/guides/${princeArchitectureGuide.slug}`;
  const isCompare = currentRoute === `/compare/${princeComparisonPage.slug}`;
  const activeRole = princeRolePages.find((r) => `/roles/${r.slug}` === currentRoute);

  return (
    <>
      <TopNav currentView={currentViewKey} onNavigate={navigate} />

      {currentRoute === '/' && <HomeView onNavigate={navigate} />}
      {currentRoute === '/about' && <AboutView onNavigate={navigate} />}
      {currentRoute === '/work' && <WorkView onNavigate={navigate} />}
      {currentRoute === '/contact' && <ContactView />}
      {currentRoute === '/resume' && <ResumeView onNavigate={navigate} />}
      {currentRoute === '/services' && <ServicesHubView withBase={withBase} onNavigate={navigate} />}
      {currentRoute === '/blog' && <ArticlesView withBase={withBase} onNavigate={navigate} />}
      {activeArticle && <ArticlesView slug={activeArticle.slug} withBase={withBase} onNavigate={navigate} />}
      {currentRoute === '/privacy' && <LegalView mode="privacy" withBase={withBase} onNavigate={navigate} />}
      {currentRoute === '/terms' && <LegalView mode="terms" withBase={withBase} onNavigate={navigate} />}
      {activeCaseStudy && <CaseStudyView study={activeCaseStudy} onNavigate={navigate} />}
      {activeService && (
        <ServiceView slug={activeService.slug} withBase={withBase} onNavigate={navigate} />
      )}
      {isTool && <PrinceToolView withBase={withBase} onNavigate={navigate} />}
      {isGuide && (
        <PrinceGuideCompareView mode="guide" withBase={withBase} onNavigate={navigate} />
      )}
      {isCompare && (
        <PrinceGuideCompareView mode="compare" withBase={withBase} onNavigate={navigate} />
      )}
      {activeRole && (
        <PrinceGuideCompareView
          mode="role"
          roleSlug={activeRole.slug}
          withBase={withBase}
          onNavigate={navigate}
        />
      )}

      <Footer onNavigate={navigate} />
      <Dock currentView={currentViewKey} onNavigate={navigate} />
    </>
  );
};

export default App;
