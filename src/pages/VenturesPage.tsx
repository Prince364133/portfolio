import React from 'react';
import { ventureCompanies } from '../data/workLogsData';
import { CompanyCard } from '../components/CompanyCard';

interface VenturesPageProps {
  onSelectCompany: (companyId: string) => void;
}

export const VenturesPage: React.FC<VenturesPageProps> = ({ onSelectCompany }) => {
  return (
    <div className="fade-in" style={{ paddingBottom: '3rem' }}>
      
      <div className="glass-card" style={{ padding: '2.5rem', marginBottom: '2.5rem' }}>
        <span className="badge badge-emerald" style={{ marginBottom: '0.75rem' }}>
          Founder & Entrepreneurial Portfolio
        </span>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>
          Startups, Creator OS & Agency Ventures
        </h1>
        <p style={{ color: '#475569', fontSize: '1rem', maxWidth: '850px', lineHeight: 1.6 }}>
          Self-founded products, AI video automation operating systems, EdTech marketplaces, consulting software, and independent development contracts. Click any card to explore associated projects and technical details.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        {ventureCompanies.map((comp) => (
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
