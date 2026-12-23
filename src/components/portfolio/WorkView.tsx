import React, { useEffect, useRef, useState } from 'react';
import { caseStudies, systemsCatalog } from '../../data/princePortfolioData';
import { setupRevealsAndScrubs } from '../../utils/portfolioEffects';
import { withBase } from '../../utils/routing';

interface WorkViewProps {
  onNavigate: (hash: string) => void;
}

type TabKey = 'case' | 'practice' | 'systems';

export const WorkView: React.FC<WorkViewProps> = ({ onNavigate }) => {
  const pageRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<TabKey>('case');

  const caseList = caseStudies.filter((c) => c.tabCategory === 'case');
  const practiceList = caseStudies.filter((c) => c.tabCategory === 'practice');

  const tabMeta: Record<TabKey, { label: string; count: number; note: string }> = {
    case: {
      label: 'Case study',
      count: caseList.length,
      note: 'The problem, the engineering decisions I made and why, and the outcome.',
    },
    practice: {
      label: 'Practice',
      count: practiceList.length,
      note: 'How I audit teams, launch stalled concepts, and run production AI workflows.',
    },
    systems: {
      label: 'Systems & Products',
      count: systemsCatalog.length,
      note: 'All 28 shipped tools, SaaS apps, enterprise platforms, and robotics R&D.',
    },
  };

  useEffect(() => {
    return setupRevealsAndScrubs(pageRef.current);
  }, [activeTab]);

  return (
    <main data-view="work" id="workPage" ref={pageRef}>
      <header className="pg ab4">
        <div aria-hidden="true" className="mesh">
          <i className="b1" />
          <i className="b2" />
          <i className="b3" />
        </div>
        <div className="wrap ab9-t">
          <div className="eyebrow">Work</div>
          <h1 className="pg-title">
            Products I built, and
            <br /> <em>the systems behind them.</em>
          </h1>
          <div className="ab9-c">
            <div className="ab-copy">
              <p className="rv">
                Case studies cover flagship launches. Practice covers engineering leadership. Systems &amp; Products spans all 28 platforms built since 2023.
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="wp-sec">
        <div className="wrap">
          <div className="wp-bar">
            <div className="wp-slot">
              <div aria-label="Work categories" className="wp-tabs" role="tablist">
                {(['case', 'practice', 'systems'] as TabKey[]).map((key) => {
                  const selected = activeTab === key;
                  return (
                    <button
                      aria-selected={selected}
                      className="wp-tab"
                      key={key}
                      role="tab"
                      tabIndex={selected ? 0 : -1}
                      type="button"
                      onClick={() => setActiveTab(key)}
                    >
                      {tabMeta[key].label} <small>({tabMeta[key].count})</small>
                    </button>
                  );
                })}
              </div>
            </div>
            <p aria-live="polite" className="wp-note" id="wpNote">
              {tabMeta[activeTab].note}
            </p>
          </div>

          {activeTab === 'case' && (
            <div className="wp-panel" role="tabpanel">
              <div className="wp-grid">
                {caseList.map((c, idx) => (
                  <a
                    className="wp-c wp-c-clean"
                    href={withBase(`/work/${c.slug}`)}
                    key={c.slug}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/work/${c.slug}`);
                    }}
                  >
                    <div className="wp-c-top">
                      <span className="k">
                        {String(idx + 1).padStart(2, '0')} · {c.kicker}
                      </span>
                      <i aria-hidden="true">↗</i>
                    </div>
                    <div className="wp-c-body">
                      <h3>{c.title}</h3>
                      <p>{c.cardDesc}</p>
                    </div>
                    <div className="wp-c-foot">
                      {c.meta?.[0] && <span className="wp-badge">{c.meta[0].value}</span>}
                      <div className="wp-tags">
                        {c.techStack.slice(0, 3).map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'practice' && (
            <div className="wp-panel" role="tabpanel">
              <div className="wp-grid">
                {practiceList.map((c, idx) => (
                  <a
                    className="wp-c wp-c-clean"
                    href={withBase(`/work/${c.slug}`)}
                    key={c.slug}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/work/${c.slug}`);
                    }}
                  >
                    <div className="wp-c-top">
                      <span className="k">
                        {String(idx + 1).padStart(2, '0')} · {c.kicker}
                      </span>
                      <i aria-hidden="true">↗</i>
                    </div>
                    <div className="wp-c-body">
                      <h3>{c.title}</h3>
                      <p>{c.cardDesc}</p>
                    </div>
                    <div className="wp-c-foot">
                      {c.meta?.[0] && <span className="wp-badge">{c.meta[0].value}</span>}
                      <div className="wp-tags">
                        {c.techStack.slice(0, 3).map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'systems' && (
            <div className="wp-panel" role="tabpanel">
              <div className="wp-grid">
                {systemsCatalog.map((sys, idx) => (
                  <div className="wp-c wp-c-clean wp-c-static" key={sys.id}>
                    <div className="wp-c-top">
                      <span className="k">
                        {String(idx + 1).padStart(2, '0')} · {sys.kicker}
                      </span>
                      <span className="wp-status">{sys.status}</span>
                    </div>
                    <div className="wp-c-body">
                      <h3>{sys.title}</h3>
                      <p>{sys.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};
