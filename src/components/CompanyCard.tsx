import React from 'react';
import { Company } from '../types';

interface CompanyCardProps {
  company: Company;
  onSelectCompany: (companyId: string) => void;
}

export const CompanyCard: React.FC<CompanyCardProps> = ({ company, onSelectCompany }) => {
  return (
    <div 
      className="glass-card fade-in" 
      onClick={() => onSelectCompany(`company-${company.id}`)}
      style={{ 
        padding: '1.25rem', 
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        minHeight: '180px'
      }}
    >
      <div>
        {/* Header Row */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.5rem', gap: '0.5rem' }}>
          <div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f172a' }}>{company.name}</h3>
            <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 500 }}>{company.type}</span>
          </div>
          <span className="badge badge-purple" style={{ fontSize: '0.7rem', whiteSpace: 'nowrap' }}>
            {company.period}
          </span>
        </div>

        {/* Role Title */}
        <h4 style={{ fontSize: '0.88rem', color: '#4f46e5', marginBottom: '0.5rem', fontWeight: 600 }}>
          {company.roleTitle}
        </h4>

        {/* Short Summary */}
        <p style={{ color: '#475569', fontSize: '0.85rem', marginBottom: '0.75rem', lineHeight: 1.45 }}>
          {company.summary}
        </p>
      </div>

      {/* Footer Row */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        paddingTop: '0.75rem',
        borderTop: '1px solid #e2e8f0',
        marginTop: '0.5rem'
      }}>
        <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
          {company.projectIds.length} Associated Projects
        </span>
        <span style={{ color: '#4f46e5', fontSize: '0.82rem', fontWeight: 700 }}>
          View Company Hub →
        </span>
      </div>
    </div>
  );
};
