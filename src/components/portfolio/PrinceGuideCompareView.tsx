import React from 'react';
import { caseStudies, princeProfile } from '../../data/princePortfolioData';
import {
  princeArchitectureGuide,
  princeComparisonPage,
  princeRolePages,
} from '../../data/seoServicesData';
import { buildWhatsAppHref, trackEvent } from '../../utils/analytics';

interface PrinceGuideCompareViewProps {
  mode: 'guide' | 'compare' | 'role';
  roleSlug?: string;
  onNavigate: (target: string) => void;
  withBase: (route: string) => string;
}

export const PrinceGuideCompareView: React.FC<PrinceGuideCompareViewProps> = ({
  mode,
  roleSlug,
  onNavigate,
  withBase,
}) => {
  if (mode === 'guide') {
    return (
      <main data-view="guide" id="workPage">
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
                Guides
              </a>
              <i aria-hidden="true">/</i>
              <b aria-current="page">30-Day Architecture Checklist</b>
            </nav>

            <div className="eyebrow" style={{ marginTop: '14px' }}>
              Engineering Playbook · Updated {princeArchitectureGuide.updatedDate}
            </div>
            <h1 className="pg-title">{princeArchitectureGuide.h1}</h1>
            <div className="ab9-c">
              <div className="ab-copy">
                <p className="ab-lead">{princeArchitectureGuide.summary}</p>
              </div>
              <div className="rs-actions">
                <a
                  className="btn"
                  href={buildWhatsAppHref(
                    princeProfile.whatsappUrl,
                    'Hi Prince, I reviewed your 30-Day SaaS & AI Architecture Checklist and want to scope v1.'
                  )}
                  rel="noopener noreferrer"
                  target="_blank"
                  onClick={() => trackEvent('whatsapp_cta_clicked', { location: 'guide_hero' })}
                >
                  Scope Your 30-Day Build ↗
                </a>
                <a
                  className="rs-btn-ghost"
                  href={withBase('/tools/ai-mvp-roi-estimator')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/tools/ai-mvp-roi-estimator');
                  }}
                >
                  Open AI ROI Estimator →
                </a>
              </div>
            </div>
          </div>
        </header>

        <div className="wrap" style={{ paddingBottom: '72px' }}>
          <section className="nx-sec">
            <div className="eyebrow">Four-Stage Launch Standard</div>
            <div className="nx-list" style={{ marginTop: '20px' }}>
              {princeArchitectureGuide.rows.map((row) => (
                <div className="nx-row" key={row.stage}>
                  <div className="nx-k tagm">{row.stage}</div>
                  <div className="nx-b">
                    <p style={{ marginBottom: '8px' }}>
                      <strong>Common Bottleneck:</strong> {row.risk}
                    </p>
                    <p>
                      <strong>Production Standard:</strong> {row.standard}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    );
  }

  if (mode === 'compare') {
    return (
      <main data-view="compare" id="workPage">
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
              <b aria-current="page">Engineering Comparison</b>
            </nav>

            <div className="eyebrow" style={{ marginTop: '14px' }}>
              Decision Guide · Updated {princeComparisonPage.updatedDate}
            </div>
            <h1 className="pg-title">{princeComparisonPage.h1}</h1>
            <div className="ab9-c">
              <div className="ab-copy">
                <p className="ab-lead">{princeComparisonPage.tldr}</p>
              </div>
              <div className="rs-actions">
                <a
                  className="btn"
                  href={buildWhatsAppHref(
                    princeProfile.whatsappUrl,
                    'Hi Prince, I am comparing hands-on engineering leadership vs agency builds for our roadmap.'
                  )}
                  rel="noopener noreferrer"
                  target="_blank"
                  onClick={() => trackEvent('whatsapp_cta_clicked', { location: 'compare_hero' })}
                >
                  Discuss Engineering Leadership ↗
                </a>
                <a
                  className="rs-btn-ghost"
                  href={withBase('/work')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/work');
                  }}
                >
                  View 28+ Shipped Systems →
                </a>
              </div>
            </div>
          </div>
        </header>

        <div className="wrap" style={{ paddingBottom: '72px' }}>
          <section className="nx-sec">
            <div className="eyebrow">Side-by-Side Comparison</div>
            <div className="nx-list" style={{ marginTop: '20px' }}>
              {princeComparisonPage.rows.map((row) => (
                <div className="nx-row" key={row.dimension}>
                  <div className="nx-k tagm">{row.dimension}</div>
                  <div className="nx-b">
                    <p style={{ marginBottom: '8px' }}>
                      <strong>Typical Dev Agency:</strong> {row.agency}
                    </p>
                    <p>
                      <strong>Prince Kumar (Hands-On Architect):</strong> {row.prince}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    );
  }

  const role = princeRolePages.find((r) => r.slug === roleSlug) ?? princeRolePages[0];
  const relatedStudies = caseStudies.filter((c) => role.relatedCaseSlugs.includes(c.slug));

  return (
    <main data-view="role" id="workPage">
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
              href={withBase('/resume')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/resume');
              }}
            >
              Roles
            </a>
            <i aria-hidden="true">/</i>
            <b aria-current="page">{role.eyebrow}</b>
          </nav>

          <div className="eyebrow" style={{ marginTop: '14px' }}>
            {role.eyebrow}
          </div>
          <h1 className="pg-title">{role.h1}</h1>
          <div className="ab9-c">
            <div className="ab-copy">
              <p className="ab-lead">{role.summary}</p>
            </div>
            <div className="rs-actions">
              <a
                className="btn"
                href={buildWhatsAppHref(
                  princeProfile.whatsappUrl,
                  `Hi Prince, reaching out regarding ${role.h1}.`
                )}
                rel="noopener noreferrer"
                target="_blank"
                onClick={() => trackEvent('whatsapp_cta_clicked', { location: 'role_hero', role: role.slug })}
              >
                Schedule Interview / Call ↗
              </a>
              <a
                className="rs-btn-ghost"
                href={withBase('/resume')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/resume');
                }}
              >
                Full Executive Resume →
              </a>
            </div>
          </div>
        </div>
      </header>

      <div className="wrap" style={{ paddingBottom: '72px' }}>
        <section className="nx-sec">
          <div className="eyebrow">Production Track Record</div>
          <div className="nx-list" style={{ marginTop: '20px' }}>
            {role.highlights.map((item, idx) => (
              <div className="nx-row" key={item}>
                <div className="nx-k tagm">0{idx + 1} · Proof</div>
                <div className="nx-b">
                  <p>{item}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="chips2" style={{ marginTop: '28px' }}>
            {role.stack.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </section>

        <section className="nx-sec">
          <div className="eyebrow">Related Case Studies</div>
          <div className="wp-grid" style={{ marginTop: '18px' }}>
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
      </div>
    </main>
  );
};
