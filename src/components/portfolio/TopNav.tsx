import React, { useEffect, useRef, useState } from 'react';
import { princeProfile } from '../../data/princePortfolioData';

interface TopNavProps {
  currentView: string;
  onNavigate: (hash: string) => void;
}

export const TopNav: React.FC<TopNavProps> = ({ currentView, onNavigate }) => {
  const navRef = useRef<HTMLElement>(null);
  const [openMenu, setOpenMenu] = useState<'mobile' | 'contact' | null>(null);

  useEffect(() => {
    const updateOverlay = () => {
      const nav = navRef.current;
      if (!nav) return;
      const y = window.scrollY;
      const p = Math.max(0, Math.min(1, y / 160));
      nav.style.setProperty('--ov', p.toFixed(3));
      nav.classList.toggle('scrolled', y > 40);
    };
    updateOverlay();
    window.addEventListener('scroll', updateOverlay, { passive: true });
    window.addEventListener('resize', updateOverlay);
    return () => {
      window.removeEventListener('scroll', updateOverlay);
      window.removeEventListener('resize', updateOverlay);
    };
  }, [currentView]);

  useEffect(() => {
    const handleDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && !target.closest('.cta-wrap')) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('click', handleDocClick);
    return () => document.removeEventListener('click', handleDocClick);
  }, []);

  const handleLink = (e: React.MouseEvent, hash: string) => {
    e.preventDefault();
    setOpenMenu(null);
    onNavigate(hash);
  };

  return (
    <nav className="top" id="nav" ref={navRef} style={{ ['--ov' as string]: '0.000' }}>
      <div className="nav-in">
        <a
          aria-label="Prince Kumar, home"
          className="logo"
          href="#/"
          onClick={(e) => handleLink(e, '#/')}
        >
          <svg aria-hidden="true" className="lm" viewBox="0 0 64 64">
            <path
              fill="#fff"
              d="M12 10h22c11 0 18 6.2 18 15.5S45 41 34 41H22v13H12V10zm10 9v13h11.5c5.2 0 8.5-2.5 8.5-6.5S38.7 19 33.5 19H22z"
            />
            <circle cx="48" cy="48" r="6" fill="#ff7a18" />
          </svg>
        </a>

        <div className="pills">
          <a
            data-v="about"
            className={currentView === 'about' ? 'on' : undefined}
            aria-current={currentView === 'about' ? 'page' : undefined}
            href="#/about"
            onClick={(e) => handleLink(e, '#/about')}
          >
            About
          </a>
          <a
            data-v="work"
            className={currentView === 'work' ? 'on' : undefined}
            aria-current={currentView === 'work' ? 'page' : undefined}
            href="#/work"
            onClick={(e) => handleLink(e, '#/work')}
          >
            Work
          </a>
          <a
            data-v="contact"
            className={currentView === 'contact' ? 'on' : undefined}
            aria-current={currentView === 'contact' ? 'page' : undefined}
            href="#/contact"
            onClick={(e) => handleLink(e, '#/contact')}
          >
            Contact
          </a>
          <span aria-hidden="true" className="sep" />
          <a
            className="rs"
            href="#/resume"
            onClick={(e) => handleLink(e, '#/resume')}
          >
            View Resume
          </a>
        </div>

        <div className={`cta-wrap mnav${openMenu === 'mobile' ? ' open' : ''}`}>
          <button
            aria-haspopup="true"
            className="mbtn"
            type="button"
            onClick={() => setOpenMenu(openMenu === 'mobile' ? null : 'mobile')}
          >
            Menu <i aria-hidden="true" />
          </button>
          <div aria-label="Site pages" className="cta-menu" role="menu">
            <div className="cta-card">
              <a
                data-v="about"
                href="#/about"
                role="menuitem"
                onClick={(e) => handleLink(e, '#/about')}
              >
                <span className="ct"><b>About</b></span>
              </a>
              <a
                data-v="work"
                href="#/work"
                role="menuitem"
                onClick={(e) => handleLink(e, '#/work')}
              >
                <span className="ct"><b>Work</b></span>
              </a>
              <a
                data-v="contact"
                href="#/contact"
                role="menuitem"
                onClick={(e) => handleLink(e, '#/contact')}
              >
                <span className="ct"><b>Contact</b></span>
              </a>
              <a
                href="#/resume"
                role="menuitem"
                onClick={(e) => handleLink(e, '#/resume')}
              >
                <span className="ct"><b>View Resume</b></span>
              </a>
            </div>
          </div>
        </div>

        <div className={`cta-wrap${openMenu === 'contact' ? ' open' : ''}`}>
          <a
            aria-haspopup="true"
            className="btn"
            href="#/contact"
            onClick={(e) => {
              if (window.matchMedia('(hover:none)').matches && openMenu !== 'contact') {
                e.preventDefault();
                setOpenMenu('contact');
              } else {
                handleLink(e, '#/contact');
              }
            }}
          >
            Get in touch <i>↗</i>
          </a>
          <div aria-label="Contact options" className="cta-menu" role="menu">
            <div className="cta-card">
              <a href={`mailto:${princeProfile.email}`} role="menuitem">
                <span className="ci">
                  <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
                    <rect height="14" rx="3" width="18" x="3" y="5" />
                    <path d="m4 8 8 6 8-6" />
                  </svg>
                </span>
                <span className="ct">
                  <b>Email</b>
                  <small>{princeProfile.email}</small>
                </span>
              </a>
              <a href={princeProfile.whatsappUrl} rel="noopener noreferrer" role="menuitem" target="_blank">
                <span className="ci">
                  <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path d="M20 11.5a8 8 0 0 1-11.9 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z" />
                    <path d="M9 9.5c.3 2.2 2.3 4.2 4.5 4.5l1.2-1.2-1.8-.9-.8.6c-.9-.4-1.6-1.1-2-2l.6-.8-.9-1.8Z" />
                  </svg>
                </span>
                <span className="ct">
                  <b>WhatsApp</b>
                  <small>Chat with me directly</small>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
