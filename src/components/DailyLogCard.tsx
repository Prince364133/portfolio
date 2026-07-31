import React, { useState } from 'react';
import { WorkLogEntry } from '../types';

interface DailyLogCardProps {
  log: WorkLogEntry;
}

export const DailyLogCard: React.FC<DailyLogCardProps> = ({ log }) => {
  // Collapsed initially by default as requested
  const [expanded, setExpanded] = useState(false);

  const getImpactBadge = (impact?: WorkLogEntry['impactScore']) => {
    switch (impact) {
      case 'Critical':
        return <span className="badge badge-rose">Critical Impact</span>;
      case 'Strategic':
        return <span className="badge badge-amber">Strategic Decision</span>;
      default:
        return <span className="badge badge-primary">High Priority</span>;
    }
  };

  const getCategoryColor = (cat: WorkLogEntry['category']) => {
    switch (cat) {
      case 'onboarding': return '#2563eb';
      case 'architecture': return '#7c3aed';
      case 'audit': return '#059669';
      case 'meeting': return '#d97706';
      case 'sprint': return '#e11d48';
      default: return '#4f46e5';
    }
  };

  const formatCommitDate = (dateStr?: string) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="glass-card fade-in" style={{ padding: '1.5rem', marginBottom: '1.25rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.75rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: getCategoryColor(log.category), textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              [{log.category}]
            </span>
            <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 500 }}>
              {log.date} ({log.week})
            </span>
          </div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0f172a' }}>{log.title}</h3>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {getImpactBadge(log.impactScore)}
          <button 
            onClick={() => setExpanded(!expanded)}
            style={{
              background: '#f1f5f9',
              border: '1px solid #cbd5e1',
              color: '#334155',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.85rem',
              fontWeight: 600,
              padding: '0.35rem 0.75rem',
              transition: 'all 0.2s ease'
            }}
          >
            {expanded ? 'Collapse ▲' : 'Expand Details & Commits ▼'}
          </button>
        </div>
      </div>

      {/* Summary */}
      <p style={{ color: '#334155', fontSize: '0.95rem', marginBottom: expanded ? '1rem' : 0, lineHeight: 1.5 }}>
        {log.summary}
      </p>

      {/* Expanded Body */}
      {expanded && (
        <div style={{ paddingTop: '0.75rem', borderTop: '1px solid #e2e8f0', marginTop: '0.75rem' }}>
          
          {/* Action Details */}
          <div style={{ marginBottom: '1rem' }}>
            <h4 style={{ fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem', fontWeight: 700 }}>
              Detailed Actions & Findings
            </h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {log.details.map((detail, idx) => (
                <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.88rem', color: '#475569', marginBottom: '0.4rem' }}>
                  <span style={{ color: '#4f46e5', fontWeight: 'bold' }}>•</span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Git Commits with Exact Timestamps */}
          {log.gitCommits && log.gitCommits.length > 0 && (
            <div style={{ marginBottom: '1rem' }}>
              <h4 style={{ fontSize: '0.8rem', color: '#7c3aed', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem', fontWeight: 700 }}>
                Git Commits Tracked ({log.gitCommits.length} Commits)
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', background: '#f8fafc', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                {log.gitCommits.map((c, idx) => (
                  <div key={idx} style={{ fontSize: '0.8rem', color: '#334155', display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <code style={{ background: '#e0e7ff', color: '#3730a3', padding: '0.1rem 0.35rem', borderRadius: '4px', fontWeight: 700, fontSize: '0.75rem' }}>
                      {c.hash || 'commit'}
                    </code>
                    {c.date && (
                      <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600 }}>
                        {formatCommitDate(c.date)}
                      </span>
                    )}
                    <span style={{ color: '#475569' }}>— {c.message}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Deliverables */}
          {log.deliverables && log.deliverables.length > 0 && (
            <div style={{ marginBottom: '1rem' }}>
              <h4 style={{ fontSize: '0.8rem', color: '#059669', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem', fontWeight: 700 }}>
                Artifacts & Deliverables Created
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {log.deliverables.map((deliv, idx) => (
                  <span key={idx} style={{
                    fontSize: '0.8rem',
                    padding: '0.25rem 0.65rem',
                    borderRadius: '6px',
                    background: '#d1fae5',
                    border: '1px solid #a7f3d0',
                    color: '#065f46',
                    fontWeight: 500
                  }}>
                    {deliv}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Attendees */}
          {log.meetingAttendees && (
            <div style={{ marginBottom: '0.75rem' }}>
              <h4 style={{ fontSize: '0.8rem', color: '#d97706', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.35rem', fontWeight: 700 }}>
                Meeting Participants
              </h4>
              <p style={{ fontSize: '0.85rem', color: '#475569' }}>
                {log.meetingAttendees.join(', ')}
              </p>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
