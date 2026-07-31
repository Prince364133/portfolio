import React from 'react';
import { Hero } from '../components/Hero';
import { CompanyCard } from '../components/CompanyCard';
import { corporateCompanies, executiveProfile } from '../data/workLogsData';
import { MainTab } from '../components/Navbar';

interface HomePageProps {
  onSelectCompany: (companyId: string) => void;
  onNavigateTab: (tab: MainTab) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onSelectCompany,
  onNavigateTab
}) => {

  return (
    <div className="fade-in" style={{ paddingBottom: '3rem' }}>
      
      {/* Overview Hero Header */}
      <Hero />

      {/* Featured Corporate Experience Preview */}
      <section style={{ marginBottom: '3.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <div>
            <span className="badge badge-purple">Corporate Hubs</span>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '0.25rem', color: '#0f172a' }}>
              Corporate Experience
            </h2>
          </div>
          <button 
            className="btn btn-secondary"
            onClick={() => onNavigateTab('corporate')}
            style={{ fontSize: '0.85rem' }}
          >
            View All Corporate Hubs →
          </button>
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
      </section>

      {/* Enterprise Systems Cluster */}
      <section style={{ marginBottom: '3.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <div>
            <span className="badge badge-rose">Enterprise Systems Cluster</span>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '0.25rem', color: '#0f172a' }}>Enterprise Dashboards, CRMs & Platforms</h2>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
          {executiveProfile.enterpriseCluster.map((ent, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a' }}>{ent.name}</h3>
                {ent.status && <span className="badge badge-amber">{ent.status}</span>}
              </div>
              <span style={{ fontSize: '0.75rem', color: '#4f46e5', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>
                {ent.category}
              </span>
              <p style={{ fontSize: '0.85rem', color: '#475569', margin: 0 }}>
                {ent.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Systems Suite */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <div>
            <span className="badge badge-emerald">Systems Suite</span>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '0.25rem', color: '#0f172a' }}>Other Systems, Tools & SaaS Products Built</h2>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {executiveProfile.otherProducts.map((prod, idx) => (
              <span 
                key={idx}
                style={{
                  fontSize: '0.85rem',
                  padding: '0.4rem 0.85rem',
                  borderRadius: '6px',
                  background: '#f8fafc',
                  border: '1px solid #cbd5e1',
                  color: '#1e293b',
                  fontWeight: 500
                }}
              >
                ✓ {prod}
              </span>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};
