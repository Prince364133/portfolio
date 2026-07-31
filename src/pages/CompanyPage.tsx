import React, { useState } from 'react';
import { companies, projects, teamAudits } from '../data/workLogsData';
import { ProjectCard } from '../components/ProjectCard';

interface CompanyPageProps {
  companyId: string;
  onBack: () => void;
  onSelectProject: (projectId: string) => void;
}

export const CompanyPage: React.FC<CompanyPageProps> = ({ companyId, onBack, onSelectProject }) => {
  const cleanId = companyId.replace('company-', '');
  const company = companies.find(c => c.id === cleanId);
  const [showAudit, setShowAudit] = useState<boolean>(false);
  
  if (!company) {
    return (
      <div className="fade-in" style={{ padding: '2rem', textAlign: 'center' }}>
        <button onClick={onBack} className="btn btn-secondary" style={{ marginBottom: '1rem' }}>
          ← Back to Corporate Experience
        </button>
        <div className="glass-card" style={{ padding: '2rem' }}>
          Company details not found for ID: {companyId}
        </div>
      </div>
    );
  }

  const companyProjects = projects.filter(p => company.projectIds.includes(p.id));

  return (
    <div className="fade-in" style={{ paddingBottom: '4rem' }}>
      
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="btn btn-secondary"
        style={{ marginBottom: '1.5rem', fontSize: '0.85rem' }}
      >
        ← Back to Companies List
      </button>

      {/* Company Banner Header */}
      <div className="glass-card" style={{ padding: '2.5rem', marginBottom: '2.5rem' }}>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <span className="badge badge-purple" style={{ marginBottom: '0.35rem' }}>
              {company.period}
            </span>
            <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#0f172a' }}>{company.name}</h1>
          </div>

          {company.websiteUrl && (
            <a 
              href={company.websiteUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
              style={{ fontSize: '0.85rem', padding: '0.5rem 1rem' }}
            >
              Visit Website ↗
            </a>
          )}
        </div>

        <h3 style={{ fontSize: '1.1rem', color: '#4f46e5', marginBottom: '1rem', fontWeight: 600 }}>
          {company.roleTitle} — {company.type}
        </h3>

        <p style={{ color: '#334155', fontSize: '1rem', marginBottom: '1.5rem', maxWidth: '950px', lineHeight: 1.6 }}>
          {company.summary}
        </p>

        {/* Key Contributions */}
        <div style={{ padding: '1.25rem', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '1.5rem' }}>
          <h4 style={{ fontSize: '0.85rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem', fontWeight: 700 }}>
            High-Impact Deliverables & Operational Scope
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.75rem' }}>
            {company.keyContributions.map((kc, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.9rem', color: '#1e293b' }}>
                <span style={{ color: '#059669', fontWeight: 'bold' }}>•</span>
                <span>{kc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Company-Specific Team Audit Toggle (For Saavik Solutions) */}
        {company.id === 'saavik' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>
                  Mandatory Team Skill & Technical Audit (8 Engineers Audited)
                </h4>
                <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>
                  Diagnostic conducted by Prince upon onboarding to evaluate team capabilities & blockers.
                </p>
              </div>

              <button 
                className={`btn ${showAudit ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setShowAudit(!showAudit)}
                style={{ fontSize: '0.85rem' }}
              >
                {showAudit ? 'Hide Team Audit Matrix ▲' : 'View Onboarding Team Audit Matrix (8 Engineers) ▼'}
              </button>
            </div>

            {showAudit && (
              <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid #cbd5e1' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
                  {teamAudits.map((member, idx) => (
                    <div key={idx} style={{ padding: '1.25rem', background: '#ffffff', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <div>
                          <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a' }}>{member.name}</h4>
                          <p style={{ fontSize: '0.82rem', color: '#4f46e5', fontWeight: 600 }}>{member.role}</p>
                          <p style={{ fontSize: '0.75rem', color: '#64748b' }}>Project: {member.project}</p>
                        </div>
                        <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>
                          {member.employmentType}
                        </span>
                      </div>

                      <div style={{ fontSize: '0.82rem', color: '#475569', marginBottom: '0.75rem' }}>
                        <span>Availability: <strong>{member.availability}</strong></span>
                      </div>

                      <div style={{ marginBottom: '0.75rem' }}>
                        <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.35rem', fontWeight: 700 }}>
                          Primary Core Skills
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                          {member.primarySkills.map((sk, i) => (
                            <span key={i} style={{
                              fontSize: '0.72rem',
                              padding: '0.15rem 0.45rem',
                              borderRadius: '4px',
                              background: '#e0e7ff',
                              color: '#3730a3',
                              fontWeight: 500
                            }}>
                              {sk}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div style={{ padding: '0.75rem', background: '#fff1f2', borderRadius: '6px', border: '1px solid #fecdd3' }}>
                        <div style={{ fontSize: '0.72rem', color: '#e11d48', fontWeight: 700, marginBottom: '0.2rem' }}>
                          Blocker / Risk Factor
                        </div>
                        <p style={{ fontSize: '0.78rem', color: '#9f1239', margin: 0, lineHeight: 1.4 }}>
                          {member.blockers}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Associated Projects (Click a Project to view its Work Logs!) */}
      <section>
        <div style={{ marginBottom: '1.25rem' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
            Projects Under {company.name} Management ({companyProjects.length})
          </h2>
          <p style={{ fontSize: '0.88rem', color: '#64748b', margin: 0 }}>
            Click on any project card below to view its date range and all daily task work logs!
          </p>
        </div>

        {companyProjects.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {companyProjects.map(proj => (
              <ProjectCard 
                key={proj.id}
                project={proj}
                onSelectProject={onSelectProject}
              />
            ))}
          </div>
        ) : (
          <div className="glass-card" style={{ padding: '2rem', color: '#64748b', textAlign: 'center' }}>
            No specific sub-projects registered for this company.
          </div>
        )}
      </section>

    </div>
  );
};
