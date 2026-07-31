import React, { useState } from 'react';
import { projects } from '../data/workLogsData';
import { ProjectCard } from '../components/ProjectCard';

interface ProjectsCatalogPageProps {
  onSelectProject: (projectId: string) => void;
}

type ProjectCategory = 'all' | 'sports' | 'edtech' | 'creator' | 'ecommerce' | 'enterprise' | 'utility';

export const ProjectsCatalogPage: React.FC<ProjectsCatalogPageProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categoryFilters: { id: ProjectCategory; label: string; count: number }[] = [
    { id: 'all', label: 'All Projects', count: projects.length },
    { id: 'sports', label: 'Sports Tech', count: 2 },
    { id: 'edtech', label: 'EdTech & Learning', count: 4 },
    { id: 'creator', label: 'Creator & AI SaaS', count: 4 },
    { id: 'ecommerce', label: 'E-Commerce & Marketplaces', count: 3 },
    { id: 'enterprise', label: 'Enterprise & CRMs', count: 8 },
    { id: 'utility', label: 'Utility, Mobile & Hardware', count: 6 }
  ];

  const sportsIds = ['kridaz', 'bms'];
  const edtechIds = ['snapshiksha-app', 'brdl-ai', 'ai-content-gen', 'lms-system'];
  const creatorIds = ['hubsnap-os', 'autoshort-studio', 'eaoversseas', 'ai-shorts-gen'];
  const ecommerceIds = ['snapkart', 'taskmate', 'giglynk'];
  const enterpriseIds = ['recruitment-platform', 'enterprise-crm', 'progress-tracker', 'boostify-dashboard', 'infusionbi-dashboard', 'instaura-software', 'solar', 'ims'];
  const utilityIds = ['joincab', 'qr-restaurant', 'snapybot', 'coin-game', 'focus-timer', 'flashcard-editor', 'winner-selector'];

  const filteredProjects = projects.filter((p) => {
    // Category match
    let categoryMatch = true;
    if (selectedCategory === 'sports') categoryMatch = sportsIds.includes(p.id);
    else if (selectedCategory === 'edtech') categoryMatch = edtechIds.includes(p.id);
    else if (selectedCategory === 'creator') categoryMatch = creatorIds.includes(p.id);
    else if (selectedCategory === 'ecommerce') categoryMatch = ecommerceIds.includes(p.id);
    else if (selectedCategory === 'enterprise') categoryMatch = enterpriseIds.includes(p.id);
    else if (selectedCategory === 'utility') categoryMatch = utilityIds.includes(p.id);

    // Search query match
    let searchMatch = true;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      searchMatch = 
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.techStack.some(t => t.toLowerCase().includes(q));
    }

    return categoryMatch && searchMatch;
  });

  return (
    <div className="fade-in" style={{ paddingBottom: '3rem' }}>
      
      {/* Header Banner */}
      <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem', borderRadius: '16px' }}>
        <span className="badge badge-purple" style={{ marginBottom: '0.5rem' }}>
          Complete Systems & Applications Catalog
        </span>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>
          All Completed & Active Projects ({projects.length})
        </h1>
        <p style={{ color: '#475569', fontSize: '1rem', maxWidth: '900px', margin: 0, lineHeight: 1.6 }}>
          Comprehensive repository of all 27 platforms, applications, enterprise tools, AI automation workflows, and mobile systems built across corporate contracts, startup ventures, and freelance client engineering.
        </p>

        {/* Search Bar Input */}
        <div style={{ marginTop: '1.25rem' }}>
          <input 
            type="text"
            placeholder="Search projects by name, technology (e.g. Next.js, Gemini, Flutter), or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem 1rem',
              fontSize: '0.9rem',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              background: '#ffffff',
              color: '#0f172a',
              outline: 'none',
              boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
            }}
          />
        </div>
      </div>

      {/* Category Filter Pills (No Scrollbar) */}
      <div 
        className="no-scrollbar"
        style={{ 
          display: 'flex', 
          gap: '0.5rem', 
          marginBottom: '1.75rem', 
          overflowX: 'auto',
          paddingBottom: '0.5rem',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none'
        }}
      >
        {categoryFilters.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            style={{
              padding: '0.45rem 0.95rem',
              borderRadius: '20px',
              border: selectedCategory === cat.id ? '1px solid #4f46e5' : '1px solid #cbd5e1',
              background: selectedCategory === cat.id ? '#4f46e5' : '#ffffff',
              color: selectedCategory === cat.id ? '#ffffff' : '#334155',
              fontSize: '0.82rem',
              fontWeight: selectedCategory === cat.id ? 700 : 500,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              transition: 'all 0.2s ease'
            }}
          >
            <span>{cat.label}</span>
            <span style={{ 
              fontSize: '0.7rem', 
              padding: '0.1rem 0.4rem', 
              borderRadius: '10px', 
              background: selectedCategory === cat.id ? 'rgba(255,255,255,0.25)' : '#f1f5f9',
              color: selectedCategory === cat.id ? '#ffffff' : '#64748b'
            }}>
              {cat.count}
            </span>
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: '#64748b' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#334155' }}>No projects match your search criteria.</h3>
          <p style={{ fontSize: '0.9rem' }}>Try clearing your search query or selecting a different category filter.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
          {filteredProjects.map((proj) => (
            <ProjectCard 
              key={proj.id}
              project={proj}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      )}

    </div>
  );
};
