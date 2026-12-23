import React from 'react';
import { caseStudies, princeProfile } from '../../data/princePortfolioData';
import { princeServicePages } from '../../data/seoServicesData';
import { buildWhatsAppHref, trackEvent } from '../../utils/analytics';

interface ServiceViewProps {
  slug: string;
  onNavigate: (target: string) => void;
  withBase: (route: string) => string;
}

export const ServiceView: React.FC<ServiceViewProps> = ({ slug, onNavigate, withBase }) => {
  const srv = princeServicePages.find((s) => s.slug === slug);
  if (!srv) return null;

  const relatedStudies = caseStudies.filter((c) => srv.relatedCaseSlugs.includes(c.slug));

  return (
    <main data-view="service" id="workPage">
      <header className="pg ab4 rs-hero">
        <div aria-hidden="true" className="mesh">
          <i className="b1" />
          <i className="b2" />
          <i className="b3" />
        </div>
        <div className="wrap ab9-t">
          <nav aria-label="Breadcrumb" className="nx-crumbs">
            <a
              href={withBase('/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
            >
              Home
            </a>
            <i aria-hidden="true">/</i>
            <a
              href={withBase('/work')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/work');
              }}
            >
              Services
            </a>
            <i aria-hidden="true">/</i>
            <b aria-current="page">{srv.eyebrow}</b>
          </nav>

          <div className="eyebrow" style={{ marginTop: '14px' }}>
            {srv.proofBadge}
          </div>
          <h1 className="pg-title">{srv.h1}</h1>
          <div className="ab9-c">
            <div className="ab-copy">
              <p className="ab-lead">{srv.heroSummary}</p>
            </div>
            <div className="rs-actions">
              <a
                className="btn"
                href={buildWhatsAppHref(princeProfile.whatsappUrl, `Hi Prince, I want to discuss ${srv.h1}.`)}
                rel="noopener noreferrer"
                target="_blank"
                onClick={() => trackEvent('whatsapp_cta_clicked', { location: 'service_hero', service: srv.slug })}
              >
                Discuss Your Build ↗
              </a>
              <a
                className="rs-btn-ghost"
                href={withBase('/tools/ai-mvp-roi-estimator')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/tools/ai-mvp-roi-estimator');
                }}
              >
                Estimate AI / MVP Scope →
              </a>
            </div>
          </div>
        </div>
      </header>

      <div className="wrap" style={{ paddingBottom: '64px' }}>
        <section className="nx-sec">
          <div className="eyebrow">Core Architecture</div>
          <div className="hl2-g" style={{ marginTop: '20px' }}>
            {srv.capabilities.map((cap) => (
              <div key={cap.num}>
                <span>{cap.num}</span>
                <h3>{cap.title}</h3>
                <p>{cap.detail}</p>
              </div>
            ))}
          </div>

          <div className="chips2" style={{ marginTop: '28px' }}>
            {srv.techStack.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </section>

        <section className="nx-sec">
          <div className="eyebrow">Proof In Production</div>
          <h2 className="title" style={{ marginTop: '10px', marginBottom: '20px' }}>
            Shipped case studies <em>for this capability.</em>
          </h2>
          <div className="wp-grid">
            {relatedStudies.map((cs, idx) => (
              <a
                className="wp-c wp-c-clean"
                href={withBase(`/work/${cs.slug}`)}
                key={cs.slug}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/work/${cs.slug}`);
                }}
              >
                <div className="wp-c-top">
                  <span className="k">
                    {String(idx + 1).padStart(2, '0')} · {cs.kicker}
                  </span>
                  <i aria-hidden="true">↗</i>
                </div>
                <div className="wp-c-body">
                  <h3>{cs.title}</h3>
                  <p>{cs.cardDesc}</p>
                </div>
                <div className="wp-c-foot">
                  <div className="wp-tags">
                    {cs.techStack.slice(0, 3).map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {srv.faqs.length > 0 && (
          <section className="nx-sec">
            <div className="eyebrow">FAQ</div>
            <div className="nx-list" style={{ marginTop: '16px' }}>
              {srv.faqs.map((f) => (
                <div className="nx-row" key={f.q}>
                  <div className="nx-k tagm">{f.q}</div>
                  <div className="nx-b">
                    <p>{f.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
};
