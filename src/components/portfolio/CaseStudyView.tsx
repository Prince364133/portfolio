import React, { useEffect, useRef, useState } from 'react';
import { CaseStudyItem, caseStudies } from '../../data/princePortfolioData';
import { setupRevealsAndScrubs } from '../../utils/portfolioEffects';
import { withBase } from '../../utils/routing';

interface CaseStudyViewProps {
  study: CaseStudyItem;
  onNavigate: (hash: string) => void;
}

export const CaseStudyView: React.FC<CaseStudyViewProps> = ({ study, onNavigate }) => {
  const pageRef = useRef<HTMLElement>(null);
  const [tocActive, setTocActive] = useState(0);
  const [tocOn, setTocOn] = useState(false);

  const base = import.meta.env.BASE_URL;
  const related = caseStudies.filter((c) => c.slug !== study.slug).slice(0, 3);

  const tocEntries = [
    { id: 'overview', label: 'Overview' },
    { id: 'summary-grid', label: 'Summary' },
    ...study.sections.map((s) => ({ id: s.id, label: s.eyebrow })),
  ];

  useEffect(() => {
    const clean = setupRevealsAndScrubs(pageRef.current);

    const onScroll = () => {
      setTocOn(window.scrollY > 260);
      const line = window.innerHeight * 0.35;
      let cur = 0;
      tocEntries.forEach((entry, idx) => {
        if (idx === 0) return;
        const el = document.getElementById(entry.id);
        if (el && el.getBoundingClientRect().top <= line) {
          cur = idx;
        }
      });
      setTocActive(cur);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clean();
      window.removeEventListener('scroll', onScroll);
    };
  }, [study.slug]);

  const scrollToSection = (id: string, idx: number) => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, opts?: object) => void } }).__lenis;
    if (idx === 0) {
      if (lenis) lenis.scrollTo(0, { duration: 1 });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 70;
    if (lenis) lenis.scrollTo(y, { duration: 1 });
    else window.scrollTo({ top: y, behavior: 'smooth' });
  };

  return (
    <>
      <main data-view={study.slug} ref={pageRef}>
        <header className="pg ab4" id="overview">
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
                Work
              </a>
              <i aria-hidden="true">/</i>
              <b aria-current="page">{study.title}</b>
            </nav>

            <h1 className="pg-title">
              {study.heroTitle} <em>{study.heroTitleEm}</em>
            </h1>

            <div className="ab9-c">
              <div className="ab-copy">
                <p>{study.heroSummary}</p>
              </div>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
                {study.liveUrl && (
                  <a className="link" href={study.liveUrl} rel="noopener noreferrer" target="_blank">
                    <span className="lt">Visit live site</span> ↗
                  </a>
                )}
                {study.githubUrl && (
                  <a className="link" href={study.githubUrl} rel="noopener noreferrer" target="_blank">
                    <span className="lt">View repository</span> ↗
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="wrap">
            <dl className="nx-data">
              {study.meta.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <div className="wrap">
          <section className="nx-sec" id="summary-grid">
            <div className="nx-grid rv">
              <div>
                <h3 className="tagm">The problem</h3>
                <p>{study.problemTurnOutcome.problem}</p>
              </div>
              <div>
                <h3 className="tagm">The turn</h3>
                <p>{study.problemTurnOutcome.turn}</p>
              </div>
              <div>
                <h3 className="tagm">What changed</h3>
                <p>{study.problemTurnOutcome.outcome}</p>
              </div>
            </div>
            <div className="chips2 rv" style={{ marginTop: '28px' }}>
              {study.techStack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </section>

          {study.sections.map((sec) => (
            <section className="nx-sec" id={sec.id} key={sec.id}>
              <div className="nx-head rv">
                <div className="eyebrow">{sec.eyebrow}</div>
                <h2 className="title">
                  {sec.title} {sec.titleEm && <em>{sec.titleEm}</em>}
                </h2>
                {sec.summary && <p className="sv-line">{sec.summary}</p>}
              </div>

              {sec.stats && (
                <div className="nx-stats rv">
                  {sec.stats.map((st) => (
                    <div key={st.heading}>
                      <b>{st.value}</b>
                      <h3>{st.heading}</h3>
                      <p>{st.sub}</p>
                    </div>
                  ))}
                </div>
              )}

              {sec.cards && (
                <div className="sv-grid sv-notes-grid" style={{ marginTop: sec.stats ? '36px' : undefined }}>
                  {sec.cards.map((card, cIdx) => (
                    <div className="kb-wide kb-note-card rv" key={card.caption}>
                      <span className="kb-note-idx">{String(cIdx + 1).padStart(2, '0')}</span>
                      <p>{card.caption}</p>
                    </div>
                  ))}
                </div>
              )}

              {sec.rows && (
                <div className="nx-list" style={{ marginTop: sec.cards || sec.stats ? '36px' : undefined }}>
                  {sec.rows.map((row) => (
                    <div className="nx-row rv" key={row.label}>
                      <div className="nx-k tagm">{row.label}</div>
                      <div className="nx-b">
                        <p>{row.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}

          <section className="nx-sec" id="moreCases">
            <div className="nx-head rv">
              <div className="eyebrow">Next</div>
              <h2 className="title">
                More projects <em>from the portfolio.</em>
              </h2>
            </div>
            <div className="wp-grid">
              {related.map((rel, idx) => (
                <a
                  className="wp-c wp-c-clean"
                  href={withBase(`/work/${rel.slug}`)}
                  key={rel.slug}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/work/${rel.slug}`);
                  }}
                >
                  <div className="wp-c-top">
                    <span className="k">
                      {String(idx + 1).padStart(2, '0')} · {rel.kicker}
                    </span>
                    <i aria-hidden="true">↗</i>
                  </div>
                  <div className="wp-c-body">
                    <h3>{rel.title}</h3>
                    <p>{rel.cardDesc}</p>
                  </div>
                  <div className="wp-c-foot">
                    {rel.meta?.[0] && <span className="wp-badge">{rel.meta[0].value}</span>}
                    <div className="wp-tags">
                      {rel.techStack.slice(0, 3).map((t) => (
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

      <nav aria-label="In this case" className={`toc${tocOn ? ' on' : ''}`}>
        <div className="toc-in">
          <p className="toc-t">In this case</p>
          <ol>
            {tocEntries.map((entry, idx) => (
              <li key={entry.id}>
                <a
                  aria-current={tocActive === idx ? 'true' : undefined}
                  aria-label={entry.label}
                  className={tocActive === idx ? 'cur' : undefined}
                  href={`#${entry.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(entry.id, idx);
                  }}
                >
                  <i />
                  <span className="l">{entry.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>
    </>
  );
};
