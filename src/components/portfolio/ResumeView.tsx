import React from 'react';
import { executiveProfile, corporateCompanies, ventureCompanies } from '../../data/workLogsData';
import { princeProfile } from '../../data/princePortfolioData';
import { withBase } from '../../utils/routing';

interface ResumeViewProps {
  onNavigate: (hash: string) => void;
}

export const ResumeView: React.FC<ResumeViewProps> = ({ onNavigate }) => {
  const experienceGroups = [
    { label: 'Corporate & Engineering Leadership', badge: 'Engineering', items: corporateCompanies },
    { label: 'Ventures & Founding Experience', badge: 'Venture', items: ventureCompanies },
  ];

  const impactStats = [
    { value: '28+', label: 'Products Shipped' },
    { value: '8+', label: 'Engineers Led' },
    { value: '124+', label: 'Deliverables' },
    { value: '40+', label: 'Enterprise Modules' },
  ];

  return (
    <main data-view="resume" id="resumePage">
      <header className="pg ab4 rs-hero">
        <div aria-hidden="true" className="mesh">
          <i className="b1" />
          <i className="b2" />
          <i className="b3" />
        </div>
        <div className="wrap rs-hero-in">
          <nav aria-label="Breadcrumb" className="nx-crumbs no-print">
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
            <b aria-current="page">Resume</b>
          </nav>

          <div className="rs-head-grid">
            <div>
              <div className="eyebrow">Curriculum Vitae · 2026</div>
              <h1 className="pg-title rs-name">{executiveProfile.name}</h1>
              <p className="rs-role-lead">{executiveProfile.masterIdentity}</p>
              <p className="rs-summary">{executiveProfile.summary}</p>
            </div>
            <div className="rs-actions no-print">
              <button className="btn rs-btn-primary" type="button" onClick={() => window.print()}>
                Print / Save PDF ↗
              </button>
              <a
                className="rs-btn-ghost"
                href={withBase('/contact')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
              >
                Get in touch →
              </a>
            </div>
          </div>

          <div className="rs-contact-bar">
            <span className="rs-contact-pill">{princeProfile.location}</span>
            <a className="rs-contact-pill" href={`mailto:${princeProfile.email}`}>
              {princeProfile.email}
            </a>
            <a className="rs-contact-pill" href={`tel:${princeProfile.phone.replace(/[^+\d]/g, '')}`}>
              {princeProfile.phone}
            </a>
            <a className="rs-contact-pill" href={princeProfile.linkedin} rel="noopener noreferrer" target="_blank">
              LinkedIn ↗
            </a>
            <a className="rs-contact-pill" href={princeProfile.github} rel="noopener noreferrer" target="_blank">
              GitHub ↗
            </a>
            <a className="rs-contact-pill" href={princeProfile.website} rel="noopener noreferrer" target="_blank">
              Website ↗
            </a>
          </div>
        </div>
      </header>

      <div className="wrap rs-body-wrap">
        <div className="rs-sheet">
          <div className="rs-metrics">
            {impactStats.map((st) => (
              <div className="rs-metric" key={st.label}>
                <strong>{st.value}</strong>
                <span>{st.label}</span>
              </div>
            ))}
          </div>

          {experienceGroups.map((grp) => (
            <section className="rs-sec" key={grp.label}>
              <div className="rs-sec-head">
                <div className="eyebrow">{grp.label}</div>
                <span className="rs-sec-count">{grp.items.length} roles</span>
              </div>
              <div className="rs-exp-list">
                {grp.items.map((comp) => (
                  <article className="rs-exp-card" key={comp.id}>
                    <div className="rs-exp-top">
                      <div>
                        <span className="rs-exp-badge">{grp.badge}</span>
                        <h3>{comp.roleTitle}</h3>
                        <p className="rs-exp-company">{comp.name}</p>
                      </div>
                      <span className="rs-period">{comp.period}</span>
                    </div>
                    <p className="rs-exp-summary">{comp.summary}</p>
                    <ul className="rs-exp-bullets">
                      {comp.keyContributions.map((k, idx) => (
                        <li key={idx}>{k}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          ))}

          <section className="rs-sec">
            <div className="rs-sec-head">
              <div className="eyebrow">Technical &amp; Leadership Stack</div>
              <span className="rs-sec-count">{executiveProfile.skillCategories.length} domains</span>
            </div>
            <div className="rs-skill-grid">
              {executiveProfile.skillCategories.map((cat) => (
                <div className="resume-box rs-skill-card" key={cat.title}>
                  <h4>{cat.title}</h4>
                  <div className="resume-chips">
                    {cat.skills.map((sk) => (
                      <span key={sk}>{sk}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rs-sec">
            <div className="rs-sec-head">
              <div className="eyebrow">Education</div>
              <span className="rs-sec-count">{executiveProfile.education.length} credentials</span>
            </div>
            <div className="rs-edu-grid">
              {executiveProfile.education.map((edu) => (
                <div className="resume-box rs-edu-card" key={edu.degree}>
                  <h4>{edu.degree}</h4>
                  <p className="rs-edu-meta">
                    {edu.institution ? `${edu.institution} · ` : ''}
                    {edu.notes}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};
