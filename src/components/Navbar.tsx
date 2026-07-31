import React from 'react';
import { Printer } from 'lucide-react';

export type MainTab = 'overview' | 'about' | 'corporate' | 'ventures' | 'projects';

interface NavbarProps {
  activeTab: MainTab;
  onTabChange: (tab: MainTab) => void;
  searchQuery?: string;
  setSearchQuery?: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange
}) => {
  const handlePrint = () => {
    window.print();
  };

  const tabs: { id: MainTab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'about', label: 'About Me' },
    { id: 'corporate', label: 'Corporate Experience' },
    { id: 'ventures', label: 'Startups & Ventures' },
    { id: 'projects', label: 'Projects Catalog' }
  ];

  return (
    <header className="glass-card" style={{ marginBottom: '2rem', padding: '1rem 1.5rem', borderRadius: '14px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        
        {/* Profile Branding */}
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
            Prince Kumar
          </h2>
          <span style={{ fontSize: '0.78rem', color: '#4f46e5', fontWeight: 600 }}>
            Engineering Lead & Product Strategist
          </span>
        </div>

        {/* Export PDF Button */}
        <div>
          <button
            className="btn btn-secondary btn-print"
            onClick={handlePrint}
            style={{ fontSize: '0.8rem', padding: '0.45rem 0.85rem' }}
          >
            <Printer size={14} /> Export PDF
          </button>
        </div>

      </div>

      {/* Navigation Tabs */}
      <nav style={{ 
        display: 'flex', 
        gap: '0.5rem', 
        marginTop: '1rem', 
        paddingTop: '0.75rem', 
        borderTop: '1px solid #e2e8f0',
        overflowX: 'auto',
        WebkitOverflowScrolling: 'touch'
      }}>
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => onTabChange(t.id)}
            style={{
              padding: '0.45rem 0.95rem',
              borderRadius: '8px',
              border: activeTab === t.id ? '1px solid #4f46e5' : '1px solid transparent',
              background: activeTab === t.id ? '#4f46e5' : 'transparent',
              color: activeTab === t.id ? '#ffffff' : '#475569',
              fontWeight: activeTab === t.id ? 700 : 500,
              fontSize: '0.88rem',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s ease'
            }}
          >
            {t.label}
          </button>
        ))}
      </nav>
    </header>
  );
};
