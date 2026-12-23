import React, { useEffect, useState } from 'react';
import { princeProfile, caseStudies } from '../../data/princePortfolioData';
import {
  princeArchitectureGuide,
  princeComparisonPage,
  princeRolePages,
  princeServicePages,
} from '../../data/seoServicesData';
import { withBase } from '../../utils/routing';

interface FooterProps {
  onNavigate: (target: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [istTime, setIstTime] = useState<string>('');
  const [openMenu, setOpenMenu] = useState(false);
  const portraitUrl = `${import.meta.env.BASE_URL}media/prince-portrait.webp`;

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
    const update = () => setIstTime(`${fmt.format(new Date()).toUpperCase()} IST`);
    update();
    const timer = window.setInterval(update, 20000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <footer className="ft" id="contact">
      <div className="wrap">
        <h2 className="ft-h display rv in">
          Let&apos;s work
          <br />
          together
        </h2>
        <div className={`cta-wrap c rv in${openMenu ? ' open' : ''}`}>
          <a
            aria-haspopup="true"
            className="btn"
            href={`mailto:${princeProfile.email}`}
            onClick={(e) => {
              if (window.matchMedia('(hover:none)').matches && !openMenu) {
                e.preventDefault();
                setOpenMenu(true);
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

        <div className="ft-mid rv in">
          <div className="ft-side l">
            Local time<span id="ftClock">{istTime || '3:30 PM IST'}</span>
          </div>
          <div className="ft-ph">
            <img alt="" aria-hidden="true" className="ft-glow" id="ftGlow" src={portraitUrl} />
            <div className="ft-photo">
              <img alt="Prince Kumar portrait" className="lz ld" id="ftImg" loading="lazy" src={portraitUrl} />
            </div>
          </div>
          <div className="ft-side r">
            Write to
            <span>
              <a className="ft-mail" href={`mailto:${princeProfile.email}`}>
                <span className="lt">{princeProfile.email}</span>
              </a>
            </span>
          </div>
        </div>

        <p className="ft-bio rv in">
          Hiring for full-stack engineering, AI automation architecture, or have a product to build from zero to launch? Tell me what you&apos;re working on and we&apos;ll take it from there.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '14px',
            margin: '32px 0 0',
            textAlign: 'left',
          }}
        >
          <div
            style={{
              padding: '16px 18px',
              borderRadius: '16px',
              border: '1px solid rgba(255,255,255,0.08)',
              background: 'rgba(255,255,255,0.025)',
            }}
          >
            <span className="tagm" style={{ color: 'var(--accent)', display: 'block', marginBottom: '6px' }}>
              100% IP &amp; Repo Ownership
            </span>
            <p style={{ margin: 0, fontSize: '13px', color: 'var(--t2)', lineHeight: 1.5 }}>
              You own the repository, TypeScript codebase, infrastructure credentials, and CI/CD pipelines from day one.
            </p>
          </div>
          <div
            style={{
              padding: '16px 18px',
              borderRadius: '16px',
              border: '1px solid rgba(255,255,255,0.08)',
              background: 'rgba(255,255,255,0.025)',
            }}
          >
            <span className="tagm" style={{ color: 'var(--accent)', display: 'block', marginBottom: '6px' }}>
              How Fast Can v1 Launch?
            </span>
            <p style={{ margin: 0, fontSize: '13px', color: 'var(--t2)', lineHeight: 1.5 }}>
              Focused AI workflow automations ship in 1–3 weeks; scoped full-stack v1 MVPs ship in 30 days.
            </p>
          </div>
          <div
            style={{
              padding: '16px 18px',
              borderRadius: '16px',
              border: '1px solid rgba(255,255,255,0.08)',
              background: 'rgba(255,255,255,0.025)',
            }}
          >
            <span className="tagm" style={{ color: 'var(--accent)', display: 'block', marginBottom: '6px' }}>
              Direct Architect Execution
            </span>
            <p style={{ margin: 0, fontSize: '13px', color: 'var(--t2)', lineHeight: 1.5 }}>
              No hand-off to junior tiers — schema, core workflows, and team code audits are led directly.
            </p>
          </div>
        </div>

        <div className="ft-seo-hub">
          <div className="ft-seo-col">
            <span className="tagm">Services, Guides &amp; Target Roles</span>
            <div className="ft-seo-links">
              {princeServicePages.map((s) => (
                <a
                  href={withBase(`/services/${s.slug}`)}
                  key={s.slug}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/services/${s.slug}`);
                  }}
                >
                  {s.h1}
                </a>
              ))}
              <a
                href={withBase(`/guides/${princeArchitectureGuide.slug}`)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/guides/${princeArchitectureGuide.slug}`);
                }}
              >
                {princeArchitectureGuide.h1}
              </a>
              <a
                href={withBase(`/compare/${princeComparisonPage.slug}`)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/compare/${princeComparisonPage.slug}`);
                }}
              >
                {princeComparisonPage.h1}
              </a>
              {princeRolePages.map((role) => (
                <a
                  href={withBase(`/roles/${role.slug}`)}
                  key={role.slug}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/roles/${role.slug}`);
                  }}
                >
                  {role.h1}
                </a>
              ))}
            </div>
          </div>
          <div className="ft-seo-col">
            <span className="tagm">Featured Case Studies &amp; Tools</span>
            <div className="ft-seo-links">
              {caseStudies.slice(0, 6).map((cs) => (
                <a
                  href={withBase(`/work/${cs.slug}`)}
                  key={cs.slug}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/work/${cs.slug}`);
                  }}
                >
                  {cs.title}
                </a>
              ))}
              <a
                href={withBase('/tools/ai-mvp-roi-estimator')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/tools/ai-mvp-roi-estimator');
                }}
              >
                Free AI Workflow ROI &amp; MVP Scope Estimator ↗
              </a>
              <a href={withBase('/pricing.md')}>Engagement Scopes &amp; Models (pricing.md) ↗</a>
            </div>
          </div>
        </div>

        <div className="ft-soc rv in">
          <a href={princeProfile.linkedin} rel="noopener noreferrer" target="_blank">
            <span className="lt">LinkedIn</span> ↗
          </a>
          <a href={princeProfile.github} rel="noopener noreferrer" target="_blank">
            <span className="lt">GitHub</span> ↗
          </a>
          <a href={princeProfile.brandSocials.x} rel="noopener noreferrer" target="_blank">
            <span className="lt">X (@PrinceProdStack)</span> ↗
          </a>
          <a href={princeProfile.brandSocials.youtube} rel="noopener noreferrer" target="_blank">
            <span className="lt">YouTube</span> ↗
          </a>
          <a href={princeProfile.brandSocials.instagram} rel="noopener noreferrer" target="_blank">
            <span className="lt">Instagram</span> ↗
          </a>
          <a href={princeProfile.website} rel="noopener noreferrer" target="_blank">
            <span className="lt">Website</span> ↗
          </a>
        </div>

        <div className="ft-bot">
          <span>
            © 2026 {princeProfile.fullName} · {princeProfile.brandName} ({princeProfile.brandHandle})
          </span>
          <span>
            Built with systems &amp; AI · <a href={withBase('/llms.txt')}>llms.txt</a> ·{' '}
            <a href={withBase('/pricing.md')}>pricing.md</a> ·{' '}
            <a href={withBase('/sitemap.xml')}>sitemap.xml</a>
          </span>
        </div>
      </div>
    </footer>
  );
};
