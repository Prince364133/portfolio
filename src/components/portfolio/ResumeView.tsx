import React from 'react';
import { executiveProfile, corporateCompanies, ventureCompanies } from '../../data/workLogsData';
import { princeProfile } from '../../data/princePortfolioData';

interface ResumeViewProps {
  onNavigate: (hash: string) => void;
}

export const ResumeView: React.FC<ResumeViewProps> = ({ onNavigate }) => {
  return (
    <main data-view="resume" id="resumePage">
      <header className="pg ab4" style={{ paddingBottom: '40px' }}>
        <div aria-hidden="true" className="mesh">
          <i className="b1" />
          <i className="b2" />
          <i className="b3" />
        </div>
        <div className="wrap ab9-t">
          <nav aria-label="Breadcrumb" className="nx-crumbs no-print">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/');
              }}
            >
              Home
            </a>
            <i aria-hidden="true">/</i>
            <b aria-current="page">Resume</b>
          </nav>

          <h1 className="pg-title">{executiveProfile.name}</h1>
          <div className="ab9-c">
            <div className="ab-copy">
              <p className="ab-lead">{executiveProfile.masterIdentity}</p>
              <p style={{ marginTop: '12px', color: 'var(--t2)' }}>{executiveProfile.summary}</p>
            </div>
            <button
              className="btn no-print"
              type="button"
              onClick={() => window.print()}
            >
              Print / Save PDF ↗
            </button>
          </div>
        </div>
      </header>

      <div className="wrap" style={{ paddingBottom: '80px' }}>
        <div className="resume-sheet">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', paddingBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)', color: 'var(--t2)', fontSize: '14px' }}>
            <span>{princeProfile.location}</span>
            <span>·</span>
            <a href={`mailto:${princeProfile.email}`}>{princeProfile.email}</a>
            <span>·</span>
            <span>{princeProfile.phone}</span>
            <span>·</span>
            <a href={princeProfile.linkedin} rel="noopener noreferrer" target="_blank">LinkedIn ↗</a>
            <span>·</span>
            <a href={princeProfile.github} rel="noopener noreferrer" target="_blank">GitHub ↗</a>
          </div>

          <div style={{ marginTop: '28px' }}>
            <div className="eyebrow">Experience</div>
            {[...corporateCompanies, ...ventureCompanies].map((comp) => (
              <div key={comp.id} style={{ marginTop: '20px', paddingBottom: '18px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                  <strong style={{ fontSize: '18px' }}>{comp.name} — {comp.roleTitle}</strong>
                  <span style={{ color: 'var(--accent)', fontFamily: 'var(--sg-mono)', fontSize: '13px' }}>{comp.period}</span>
                </div>
                <p style={{ color: 'var(--t2)', fontSize: '14px', margin: '8px 0' }}>{comp.summary}</p>
                <ul style={{ margin: '6px 0 0 18px', color: 'var(--t2)', fontSize: '14px', lineHeight: 1.6 }}>
                  {comp.keyContributions.map((k, idx) => (
                    <li key={idx}>{k}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '32px' }}>
            <div className="eyebrow">Technical &amp; Leadership Skills</div>
            <div className="resume-grid">
              {executiveProfile.skillCategories.map((cat) => (
                <div className="resume-box" key={cat.title}>
                  <h4>{cat.title}</h4>
                  <div className="resume-chips">
                    {cat.skills.map((sk) => (
                      <span key={sk}>{sk}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: '32px' }}>
            <div className="eyebrow">Education</div>
            <div className="resume-grid">
              {executiveProfile.education.map((edu) => (
                <div className="resume-box" key={edu.degree}>
                  <h4>{edu.degree}</h4>
                  <p style={{ margin: 0, color: 'var(--t2)', fontSize: '13.5px' }}>
                    {edu.institution ? `${edu.institution} · ` : ''}
                    {edu.notes}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
