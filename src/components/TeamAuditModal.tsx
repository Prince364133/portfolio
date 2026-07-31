import React from 'react';
import { teamAudits } from '../data/workLogsData';

export const TeamAuditPage: React.FC = () => {
  return (
    <div className="fade-in" style={{ paddingBottom: '3rem' }}>
      
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <span className="badge badge-emerald">Leadership Audit</span>
          <span className="badge badge-purple">February 27 – March 1, 2025</span>
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#0f172a' }}>
          Mandatory Team Skill & Technical Audit Matrix
        </h1>
        <p style={{ color: '#475569', fontSize: '1rem', maxWidth: '850px' }}>
          Comprehensive diagnostic conducted by Prince across all 8 team members upon onboarding. Designed to evaluate primary capabilities, secondary skills, availability, cloud/infra blockers, and task allocation boundaries.
        </p>
      </div>

      {/* Grid of Team Members */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        {teamAudits.map((member, idx) => (
          <div key={idx} className="glass-card" style={{ padding: '1.5rem' }}>
            
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0f172a' }}>{member.name}</h3>
                <p style={{ fontSize: '0.85rem', color: '#4f46e5', fontWeight: 600 }}>{member.role}</p>
                <p style={{ fontSize: '0.75rem', color: '#64748b' }}>Project: {member.project}</p>
              </div>
              <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>
                {member.employmentType}
              </span>
            </div>

            <div style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '1rem' }}>
              <span>Availability: <strong>{member.availability}</strong></span>
            </div>

            {/* Primary Skills */}
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.35rem', fontWeight: 700 }}>
                Primary Core Skills
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {member.primarySkills.map((sk, i) => (
                  <span key={i} style={{
                    fontSize: '0.75rem',
                    padding: '0.15rem 0.5rem',
                    borderRadius: '4px',
                    background: '#e0e7ff',
                    color: '#3730a3',
                    border: '1px solid #c7d2fe',
                    fontWeight: 500
                  }}>
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            {/* Blockers & Restrictions */}
            <div style={{ padding: '0.85rem', background: '#fff1f2', borderRadius: '8px', border: '1px solid #fecdd3' }}>
              <div style={{ fontSize: '0.75rem', color: '#e11d48', fontWeight: 700, marginBottom: '0.25rem' }}>
                Blocker / Risk Factor
              </div>
              <p style={{ fontSize: '0.8rem', color: '#9f1239', margin: 0, lineHeight: 1.4 }}>
                {member.blockers}
              </p>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
