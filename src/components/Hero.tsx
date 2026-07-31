import React, { useState } from 'react';
import { executiveProfile, projects } from '../data/workLogsData';

interface HeroProps {
  onExploreProjects?: () => void;
  onViewAudit?: () => void;
}

export const Hero: React.FC<HeroProps> = () => {
  const { contact } = executiveProfile;
  const [selectedRoleIndex, setSelectedRoleIndex] = useState<number | null>(null);

  const activeTagline = selectedRoleIndex !== null 
    ? `${executiveProfile.roleTaglines[selectedRoleIndex].role} | ${executiveProfile.roleTaglines[selectedRoleIndex].focus}`
    : executiveProfile.masterIdentity;

  return (
    <div className="glass-card fade-in" style={{ padding: '2.5rem', marginBottom: '2.5rem', position: 'relative', overflow: 'hidden' }}>
      
      {/* Executive Badges with Experience Highlights */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        <span className="badge badge-primary">
          Master Career Profile & Portfolio
        </span>
        <span className="badge badge-purple">
          3.5+ Years Software Development (Since 2023)
        </span>
        <span className="badge badge-emerald">
          2+ Years Corporate Experience
        </span>
        <span className="badge badge-amber">
          AI & Full-Stack Systems Architecture
        </span>
      </div>

      <div>
        {/* Main Title & Master Identity */}
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem', lineHeight: 1.2, color: '#0f172a' }}>
          {executiveProfile.name}
        </h1>
        
        <p style={{ fontSize: '1.15rem', color: '#4f46e5', fontWeight: 700, marginBottom: '0.75rem' }}>
          {activeTagline}
        </p>

        {/* Role Tagline Quick Index Switcher */}
        <div style={{ marginBottom: '1.25rem', padding: '0.75rem 1rem', background: '#f1f5f9', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem', fontWeight: 700 }}>
            Quick Identity Filter (Match Resume Title to Role)
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            <button
              onClick={() => setSelectedRoleIndex(null)}
              style={{
                fontSize: '0.75rem',
                padding: '0.2rem 0.5rem',
                borderRadius: '4px',
                border: '1px solid #cbd5e1',
                background: selectedRoleIndex === null ? '#4f46e5' : '#ffffff',
                color: selectedRoleIndex === null ? '#ffffff' : '#334155',
                cursor: 'pointer',
                fontWeight: 600
              }}
            >
              Master Identity
            </button>
            {executiveProfile.roleTaglines.map((rt, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedRoleIndex(idx)}
                style={{
                  fontSize: '0.75rem',
                  padding: '0.2rem 0.55rem',
                  borderRadius: '4px',
                  border: '1px solid #cbd5e1',
                  background: selectedRoleIndex === idx ? '#4f46e5' : '#ffffff',
                  color: selectedRoleIndex === idx ? '#ffffff' : '#334155',
                  cursor: 'pointer',
                  fontWeight: 500
                }}
              >
                {rt.role}
              </button>
            ))}
          </div>
        </div>

        <p style={{ color: '#475569', fontSize: '1rem', marginBottom: '1.5rem', maxWidth: '950px', lineHeight: 1.6 }}>
          {executiveProfile.summary}
        </p>

        {/* Contact Info Bar */}
        <div style={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          gap: '1.25rem', 
          padding: '1rem 1.25rem', 
          background: '#f8fafc', 
          borderRadius: '10px', 
          border: '1px solid #e2e8f0',
          marginBottom: '1.5rem',
          fontSize: '0.88rem',
          color: '#334155'
        }}>
          <div>
            <strong>Location:</strong> <span>{contact.location}</span>
          </div>

          <a href={`mailto:${contact.email}`} style={{ color: '#4f46e5', fontWeight: 600 }}>
            <strong>Email:</strong> {contact.email}
          </a>

          <a href={`tel:${contact.phone}`} style={{ color: '#334155' }}>
            <strong>Phone:</strong> {contact.phone}
          </a>

          <a href={contact.linkedin} target="_blank" rel="noreferrer" style={{ color: '#4f46e5', fontWeight: 600 }}>
            LinkedIn ↗
          </a>

          <a href={contact.github} target="_blank" rel="noreferrer" style={{ color: '#4f46e5', fontWeight: 600 }}>
            GitHub ↗
          </a>

          <a href={contact.website} target="_blank" rel="noreferrer" style={{ color: '#4f46e5', fontWeight: 600 }}>
            Personal Site ↗
          </a>
        </div>

        {/* Live Ventures / Portfolio Links */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '0.78rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem', fontWeight: 700 }}>
            Live Venture & Client Sites
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {contact.additionalLinks.map((link, idx) => (
              <a 
                key={idx}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                style={{
                  fontSize: '0.8rem',
                  padding: '0.25rem 0.65rem',
                  borderRadius: '6px',
                  background: '#e0e7ff',
                  border: '1px solid #c7d2fe',
                  color: '#3730a3',
                  fontWeight: 500,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>

        {/* Work Style Principles */}
        <div style={{ 
          marginBottom: '1.5rem', 
          padding: '1.15rem 1.25rem', 
          background: '#f8fafc', 
          borderRadius: '12px', 
          border: '1px solid #e2e8f0' 
        }}>
          <h4 style={{ fontSize: '0.82rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem', fontWeight: 700 }}>
            Work Style & Engineering Philosophy
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.85rem', color: '#1e293b', fontWeight: 500 }}>
            <span>⚡ Execution-first, no fluff</span> • 
            <span>🚀 Builds fast, iterates faster</span> • 
            <span>🎯 Truth & market reality over assumptions</span> • 
            <span>⚙️ Systems over hacks</span> • 
            <span>📈 Scale over short-term wins</span>
          </div>
        </div>

        {/* Stats Bar */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', 
          gap: '1rem', 
          padding: '1.25rem',
          background: '#f8fafc',
          borderRadius: '12px',
          border: '1px solid #e2e8f0'
        }}>
          <div>
            <div style={{ fontSize: '1.85rem', fontWeight: 800, color: '#4f46e5' }}>3.5+ Yrs</div>
            <div style={{ fontSize: '0.78rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Software Dev (Since '23)</div>
          </div>
          <div>
            <div style={{ fontSize: '1.85rem', fontWeight: 800, color: '#7c3aed' }}>2+ Yrs</div>
            <div style={{ fontSize: '0.78rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Corporate Experience</div>
          </div>
          <div>
            <div style={{ fontSize: '1.85rem', fontWeight: 800, color: '#059669' }}>{projects.length}</div>
            <div style={{ fontSize: '0.78rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Projects & Systems Built</div>
          </div>
          <div>
            <div style={{ fontSize: '1.85rem', fontWeight: 800, color: '#d97706' }}>8</div>
            <div style={{ fontSize: '0.78rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Engineers Audited</div>
          </div>
        </div>

      </div>
    </div>
  );
};
