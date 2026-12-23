import React, { useEffect, useState } from 'react';
import { withBase } from '../../utils/routing';

interface DockProps {
  currentView: string;
  onNavigate: (hash: string) => void;
}

export const Dock: React.FC<DockProps> = ({ currentView, onNavigate }) => {
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 160);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentView]);

  const scrollToTop = () => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, opts?: object) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div
      aria-label="Page controls"
      className={`dock${atTop ? ' at-top' : ''}`}
      id="dock"
      role="group"
    >
      <a
        aria-label="Home"
        className="dk-b dk-home"
        hidden={currentView === 'home'}
        href={withBase('/')}
        id="dkHome"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/');
        }}
      >
        <svg aria-hidden="true" fill="none" height="12" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" viewBox="0 0 16 16" width="12">
          <path d="M2.5 7.2 8 2.5l5.5 4.7M4 6.5V13h8V6.5" />
        </svg>
        <span>Home</span>
      </a>
      <button
        aria-label="Back to top"
        className="dk-b dk-top"
        id="dkTop"
        type="button"
        onClick={scrollToTop}
      >
        <svg aria-hidden="true" fill="none" height="12" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" viewBox="0 0 16 16" width="12">
          <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
        </svg>
        <span>Top</span>
      </button>
    </div>
  );
};
