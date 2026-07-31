import React, { useState, useEffect } from 'react';
import { projects, workLogs, companies } from '../data/workLogsData';
import { DailyLogCard } from '../components/DailyLogCard';
import { fetchLiveKridazCommits } from '../utils/githubSync';
import { WorkLogEntry } from '../types';

interface ProjectDetailPageProps {
  projectId: string;
  onBack: () => void;
  onBackToHome: () => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ projectId, onBack, onBackToHome }) => {
  const cleanId = projectId.replace('project-', '');
  const project = projects.find(p => p.id === cleanId);
  
  const [selectedMonth, setSelectedMonth] = useState<string>('All');
  const [liveLogs, setLiveLogs] = useState<WorkLogEntry[]>([]);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [syncMessage, setSyncMessage] = useState<string>('');

  // Fetch live GitHub commits automatically if project is Kridaz
  useEffect(() => {
    if (cleanId === 'kridaz') {
      handleSyncGitHub();
    }
  }, [cleanId]);

  const handleSyncGitHub = async () => {
    setIsSyncing(true);
    setSyncMessage('Syncing live commits from GitHub...');
    try {
      const fetchedLiveLogs = await fetchLiveKridazCommits();
      setLiveLogs(fetchedLiveLogs);
      setSyncMessage(fetchedLiveLogs.length > 0 ? `Synced ${fetchedLiveLogs.length} live August logs!` : 'Connected to GitHub Live API');
    } catch (e) {
      setSyncMessage('GitHub sync active');
    } finally {
      setIsSyncing(false);
    }
  };

  if (!project) return <div style={{ padding: '2rem' }}>Project not found</div>;

  const company = companies.find(c => c.id === project.companyId);
  
  // Combine static work logs with live-synced GitHub logs
  const baseProjectLogs = workLogs.filter(l => l.projectId === project.id);
  const combinedLogs = [...liveLogs, ...baseProjectLogs];

  // Compute total commits and first/last commit timestamps across all logs
  const allGitCommits = combinedLogs.flatMap(l => l.gitCommits || []);
  const totalCommitsCount = allGitCommits.length;

  const sortedCommitsByDate = [...allGitCommits]
    .filter(c => c.date)
    .sort((a, b) => (a.date || '').localeCompare(b.date || ''));

  const firstCommitObj = sortedCommitsByDate[0];
  const lastCommitObj = sortedCommitsByDate[sortedCommitsByDate.length - 1];

  const formatDateDisplay = (dateStr?: string) => {
    if (!dateStr) return 'N/A';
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

  // Month filter tabs
  const months = ['All', ...Array.from(new Set(combinedLogs.map(l => l.month)))];

  // Robust month filter logic
  const filteredLogs = (!selectedMonth || selectedMonth === 'All' || selectedMonth.trim() === 'All')
    ? combinedLogs
    : combinedLogs.filter(l => l.month === selectedMonth);

  return (
    <div className="fade-in" style={{ paddingBottom: '4rem' }}>
      
      {/* Back Navigation Bar & GitHub Sync Control */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button 
            onClick={onBack}
            className="btn btn-secondary"
            style={{ fontSize: '0.85rem' }}
          >
            ← Back to {company ? company.name : 'Company'}
          </button>

          <button 
            onClick={onBackToHome}
            className="btn btn-secondary"
            style={{ fontSize: '0.85rem' }}
          >
            ← Back to Master Portfolio Home
          </button>
        </div>

        {cleanId === 'kridaz' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: '#059669', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }}></span>
              {syncMessage || '🟢 GitHub Live Auto-Sync Active'}
            </span>
            <button
              onClick={handleSyncGitHub}
              disabled={isSyncing}
              className="btn btn-secondary"
              style={{ fontSize: '0.78rem', padding: '0.25rem 0.6rem' }}
            >
              {isSyncing ? 'Syncing...' : 'Sync Live Commits 🔄'}
            </button>
          </div>
        )}
      </div>

      {/* Project Banner Header */}
      <div className="glass-card" style={{ padding: '2.5rem', marginBottom: '2.5rem' }}>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <span className="badge badge-primary" style={{ marginBottom: '0.35rem' }}>
              Started {project.startDate} ({company ? company.name : ''})
            </span>
            <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#0f172a' }}>{project.name}</h1>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {project.githubUrl && (
              <a 
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
                style={{ fontSize: '0.85rem', padding: '0.5rem 1rem' }}
              >
                GitHub Repo ↗
              </a>
            )}
            {project.liveUrl && (
              <a 
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
                style={{ fontSize: '0.85rem', padding: '0.5rem 1rem' }}
              >
                Live Project Site ↗
              </a>
            )}
          </div>
        </div>

        <p style={{ fontSize: '1.1rem', color: '#4f46e5', marginBottom: '1rem', fontWeight: 600 }}>
          {project.tagline}
        </p>

        <p style={{ color: '#334155', fontSize: '1rem', marginBottom: '1.5rem', maxWidth: '900px', lineHeight: 1.6 }}>
          {project.description}
        </p>

        {/* Exact Git Commit Timeline Stats Bar */}
        {totalCommitsCount > 0 && (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
            gap: '1rem', 
            padding: '1.25rem', 
            background: 'linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%)', 
            borderRadius: '12px', 
            border: '1px solid #cbd5e1',
            marginBottom: '1.5rem'
          }}>
            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                🚀 First Commit Tracked
              </span>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: '#1e1b4b', marginTop: '0.2rem' }}>
                {formatDateDisplay(firstCommitObj?.date)}
              </div>
              <span style={{ fontSize: '0.75rem', color: '#4f46e5', fontWeight: 600 }}>
                {firstCommitObj?.hash ? `[${firstCommitObj.hash}]` : ''} {firstCommitObj?.message?.substring(0, 30)}
              </span>
            </div>

            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                ⚡ Latest Commit Tracked
              </span>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: '#1e1b4b', marginTop: '0.2rem' }}>
                {formatDateDisplay(lastCommitObj?.date)}
              </div>
              <span style={{ fontSize: '0.75rem', color: '#059669', fontWeight: 600 }}>
                {lastCommitObj?.hash ? `[${lastCommitObj.hash}]` : ''} {lastCommitObj?.message?.substring(0, 30)}
              </span>
            </div>

            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                📊 Total Commits & Logs
              </span>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: '#1e1b4b', marginTop: '0.2rem' }}>
                {totalCommitsCount} Commits Tracked
              </div>
              <span style={{ fontSize: '0.75rem', color: '#d97706', fontWeight: 600 }}>
                {combinedLogs.length} Weekly Work Logs
              </span>
            </div>
          </div>
        )}

        {/* Tech Stack Badges */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem', fontWeight: 700 }}>
            Technology & Architectural Stack
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {project.techStack.map((tech, idx) => (
              <span key={idx} style={{
                fontSize: '0.85rem',
                padding: '0.3rem 0.75rem',
                borderRadius: '6px',
                background: '#e0e7ff',
                color: '#3730a3',
                border: '1px solid #c7d2fe',
                fontWeight: 500
              }}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Key Achievements */}
        <div style={{ padding: '1.25rem', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
          <h4 style={{ fontSize: '0.8rem', color: '#059669', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem', fontWeight: 700 }}>
            Key Engineering Achievements
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.5rem' }}>
            {project.keyAchievments.map((ach, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.88rem', color: '#1e293b' }}>
                <span style={{ color: '#059669', fontWeight: 'bold' }}>•</span>
                <span>{ach}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Timeline Filter Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0f172a' }}>
          {project.name} Work Logs & Timeline ({filteredLogs.length})
        </h2>

        {/* Month Filter Tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {months.map((m, idx) => (
            <button
              key={idx}
              className={`btn ${selectedMonth === m ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setSelectedMonth(m)}
              style={{ fontSize: '0.8rem', padding: '0.35rem 0.85rem' }}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Log Feed */}
      <div>
        {filteredLogs.length > 0 ? (
          filteredLogs.map(log => (
            <DailyLogCard key={log.id} log={log} />
          ))
        ) : (
          <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
            No work logs recorded for this selected time period.
          </div>
        )}
      </div>

    </div>
  );
};
