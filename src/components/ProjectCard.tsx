import React from 'react';
import { Project } from '../types';
import { workLogs } from '../data/workLogsData';

interface ProjectCardProps {
  project: Project;
  onSelectProject: (projectId: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelectProject }) => {
  // Compute exact logged range for this project from actual work log entries
  const projectLogs = workLogs.filter(log => log.projectId === project.id);
  
  let loggedRangeText = `Period: ${project.startDate} – Present`;
  let logsCountText = ``;

  if (projectLogs.length > 0) {
    // Sort logs by date ascending
    const sortedLogs = [...projectLogs].sort((a, b) => a.date.localeCompare(b.date));
    const firstDate = sortedLogs[0].date;
    const lastDate = sortedLogs[sortedLogs.length - 1].date;

    // Helper to format YYYY-MM-DD into readable date
    const formatDate = (dStr: string) => {
      const dateObj = new Date(dStr);
      if (isNaN(dateObj.getTime())) return dStr;
      return dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    const formattedFirst = formatDate(firstDate);
    const formattedLast = formatDate(lastDate);

    if (sortedLogs.length === 1) {
      loggedRangeText = `Logged: ${formattedFirst}`;
    } else {
      loggedRangeText = `Logged: ${formattedFirst} – ${formattedLast}`;
    }

    logsCountText = `${sortedLogs.length} ${sortedLogs.length === 1 ? 'Work Log' : 'Work Logs'}`;
  }

  const getStatusBadge = (status: Project['status']) => {
    switch (status) {
      case 'Scaling':
        return <span className="badge badge-rose">{status}</span>;
      case 'Live v1':
        return <span className="badge badge-emerald">{status}</span>;
      case 'Completed':
        return <span className="badge badge-purple">{status}</span>;
      default:
        return <span className="badge badge-primary">{status}</span>;
    }
  };

  return (
    <div 
      className="glass-card fade-in"
      onClick={() => onSelectProject(`project-${project.id}`)}
      style={{
        padding: '1.5rem',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%'
      }}
    >
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0f172a' }}>{project.name}</h3>
          {getStatusBadge(project.status)}
        </div>

        {/* Dynamic Work Log Date Range & Count Badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.65rem' }}>
          <span className="badge badge-amber" style={{ fontSize: '0.72rem' }}>
            📅 {loggedRangeText}
          </span>
          {logsCountText && (
            <span className="badge badge-purple" style={{ fontSize: '0.72rem' }}>
              📝 {logsCountText}
            </span>
          )}
        </div>

        <p style={{ fontSize: '0.85rem', color: '#4f46e5', marginBottom: '0.75rem', fontWeight: 600 }}>
          {project.tagline}
        </p>

        <p style={{ color: '#475569', fontSize: '0.85rem', marginBottom: '1rem', lineHeight: 1.5 }}>
          {project.description}
        </p>

        {/* Tech Stack */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
          {project.techStack.map((tech, idx) => (
            <span 
              key={idx}
              style={{
                fontSize: '0.75rem',
                padding: '0.2rem 0.55rem',
                borderRadius: '4px',
                background: '#f1f5f9',
                color: '#334155',
                border: '1px solid #e2e8f0',
                fontWeight: 500
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: '0.85rem',
        borderTop: '1px solid #e2e8f0'
      }}>
        {project.githubUrl ? (
          <a 
            href={project.githubUrl} 
            target="_blank" 
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            style={{ fontSize: '0.8rem', color: '#4f46e5', fontWeight: 600 }}
          >
            Repository ↗
          </a>
        ) : project.liveUrl ? (
          <a 
            href={project.liveUrl} 
            target="_blank" 
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            style={{ fontSize: '0.8rem', color: '#4f46e5', fontWeight: 600 }}
          >
            Live Site ↗
          </a>
        ) : (
          <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Enterprise Project</span>
        )}

        <span style={{ color: '#4f46e5', fontSize: '0.85rem', fontWeight: 700 }}>
          View Work Logs →
        </span>
      </div>
    </div>
  );
};
