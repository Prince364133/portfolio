import React, { useState } from 'react';
import { executiveProfile } from '../data/workLogsData';

interface AboutPageProps {
  onViewAudit: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onViewAudit }) => {
  const { contact } = executiveProfile;
  const [selectedRoleIndex, setSelectedRoleIndex] = useState<number | null>(null);

  const activeTagline = selectedRoleIndex !== null 
    ? `${executiveProfile.roleTaglines[selectedRoleIndex].role} | ${executiveProfile.roleTaglines[selectedRoleIndex].focus}`
    : executiveProfile.masterIdentity;

  return (
    <div className="fade-in" style={{ paddingBottom: '3rem' }}>
      
      {/* Header Banner */}
      <div className="glass-card" style={{ padding: '2.5rem', marginBottom: '2.5rem' }}>
        
        <span className="badge badge-primary" style={{ marginBottom: '0.75rem' }}>
          Dedicated Executive Profile & Career Background
        </span>

        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>
          About {executiveProfile.name}
        </h1>

        <p style={{ fontSize: '1.15rem', color: '#4f46e5', fontWeight: 700, marginBottom: '1rem' }}>
          {activeTagline}
        </p>

        {/* Role Tagline Switcher */}
        <div style={{ marginBottom: '1.5rem', padding: '0.85rem 1.15rem', background: '#f1f5f9', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.78rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem', fontWeight: 700 }}>
            Quick Identity Filter (Match Resume Title to Role)
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            <button
              onClick={() => setSelectedRoleIndex(null)}
              style={{
                fontSize: '0.78rem',
                padding: '0.25rem 0.6rem',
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
                  fontSize: '0.78rem',
                  padding: '0.25rem 0.6rem',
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

        <p style={{ color: '#334155', fontSize: '1.05rem', lineHeight: 1.65, marginBottom: '1.5rem', maxWidth: '950px' }}>
          {executiveProfile.summary}
        </p>

        {/* Contact Info Bar */}
        <div style={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          gap: '1.25rem', 
          padding: '1.15rem 1.25rem', 
          background: '#f8fafc', 
          borderRadius: '10px', 
          border: '1px solid #e2e8f0',
          marginBottom: '1.5rem',
          fontSize: '0.9rem',
          color: '#334155'
        }}>
          <div>
            <strong>Location:</strong> <span>{contact.location}</span>
          </div>

          <a href={`mailto:${contact.email}`} style={{ color: '#334155' }}>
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

        {/* Live Venture Links */}
        <div>
          <div style={{ fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem', fontWeight: 700 }}>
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
                  fontSize: '0.82rem',
                  padding: '0.3rem 0.75rem',
                  borderRadius: '6px',
                  background: '#e0e7ff',
                  border: '1px solid #c7d2fe',
                  color: '#3730a3',
                  fontWeight: 500
                }}
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* Education Background Section */}
      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.25rem' }}>
          Education & Academic Background
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
          {executiveProfile.education.map((edu, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.35rem' }}>
                {edu.degree}
              </h3>
              {edu.institution && (
                <div style={{ fontSize: '0.85rem', color: '#4f46e5', fontWeight: 600, marginBottom: '0.35rem' }}>
                  {edu.institution}
                </div>
              )}
              {edu.notes && (
                <div style={{ fontSize: '0.85rem', color: '#64748b' }}>
                  {edu.notes}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Complete Skills Matrix */}
      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.25rem' }}>
          Technical, Product & Growth Skill Matrix (10 Categorized Clusters)
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
          {executiveProfile.skillCategories.map((cat, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '1.35rem' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#4f46e5', marginBottom: '0.75rem' }}>
                {cat.title}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {cat.skills.map((skill, sIdx) => (
                  <span 
                    key={sIdx}
                    style={{
                      fontSize: '0.78rem',
                      padding: '0.25rem 0.6rem',
                      borderRadius: '5px',
                      background: '#f1f5f9',
                      color: '#334155',
                      border: '1px solid #e2e8f0',
                      fontWeight: 500
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Earned Soft Skills */}
      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.25rem' }}>
          Earned Competencies ("Earned, Not Claimed")
        </h2>
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {executiveProfile.softSkills.map((ss, idx) => (
              <span key={idx} style={{
                fontSize: '0.88rem',
                padding: '0.4rem 0.85rem',
                borderRadius: '6px',
                background: '#fef3c7',
                border: '1px solid #fde68a',
                color: '#92400e',
                fontWeight: 600
              }}>
                • {ss}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div style={{ textAlign: 'center' }}>
        <button className="btn btn-secondary" onClick={onViewAudit}>
          View Team Skill & Technical Audit Matrix →
        </button>
      </div>

    </div>
  );
};
