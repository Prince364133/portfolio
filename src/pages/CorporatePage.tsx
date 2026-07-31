import React from 'react';
import { corporateCompanies } from '../data/workLogsData';
import { CompanyCard } from '../components/CompanyCard';

interface CorporatePageProps {
  onSelectCompany: (companyId: string) => void;
}

export const CorporatePage: React.FC<CorporatePageProps> = ({ onSelectCompany }) => {
  return (
    <div className="fade-in" style={{ paddingBottom: '3rem' }}>
      
      <div className="glass-card" style={{ padding: '2.5rem', marginBottom: '2.5rem' }}>
        <span className="badge badge-purple" style={{ marginBottom: '0.75rem' }}>
          Dedicated Corporate Work Experience
        </span>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>
          Corporate Experience
        </h1>
        <p style={{ color: '#475569', fontSize: '1rem', maxWidth: '850px', lineHeight: 1.6 }}>
          Detailed record of corporate contracts, engineering management, team auditing across 8 developers, and architectural leadership. Click any company hub card to view join date, role scope, sub-projects, and daily task logs!
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        {corporateCompanies.map((comp) => (
          <CompanyCard 
            key={comp.id}
            company={comp}
            onSelectCompany={onSelectCompany}
          />
        ))}
      </div>

    </div>
  );
};
