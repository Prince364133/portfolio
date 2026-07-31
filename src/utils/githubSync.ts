import { WorkLogEntry } from '../types';

export interface GitHubCommitItem {
  sha: string;
  commit: {
    author: {
      date: string;
      name: string;
    };
    message: string;
  };
  html_url: string;
}

export async function fetchLiveKridazCommits(): Promise<WorkLogEntry[]> {
  try {
    const res = await fetch('https://api.github.com/repos/Prince364133/kridaz/commits?per_page=100', {
      headers: {
        'Accept': 'application/vnd.github.v3+json'
      }
    });

    if (!res.ok) {
      console.warn('GitHub API rate limit or error:', res.status);
      return [];
    }

    const data: GitHubCommitItem[] = await res.json();
    if (!Array.isArray(data)) return [];

    // Filter commits starting August 1, 2026 onwards
    const augustCommits = data.filter(c => {
      const dateStr = c.commit?.author?.date;
      return dateStr && new Date(dateStr) >= new Date('2026-08-01T00:00:00Z');
    });

    if (augustCommits.length === 0) {
      return [];
    }

    // Group August commits into weekly work logs
    const weekGroups: Record<string, GitHubCommitItem[]> = {};

    for (const c of augustCommits) {
      const d = new Date(c.commit.author.date);
      const day = d.getDate();
      const weekNum = Math.ceil(day / 7);
      const key = `2026-08-W${weekNum}`;
      if (!weekGroups[key]) weekGroups[key] = [];
      weekGroups[key].push(c);
    }

    const liveLogs: WorkLogEntry[] = Object.keys(weekGroups).map((key, idx) => {
      const groupCommits = weekGroups[key];
      const latestDate = groupCommits[0].commit.author.date;
      const latestMsg = groupCommits[0].commit.message.replace(/\n/g, ' ');

      return {
        id: `log-kridaz-live-${key}`,
        date: latestDate.split('T')[0],
        month: "August 2026",
        week: `Week ${key.split('-W')[1]} (August 2026) [Live GitHub Sync]`,
        title: `🟢 Live GitHub Commit: ${latestMsg.substring(0, 65)}`,
        category: "feature",
        companyId: "saavik",
        projectId: "kridaz",
        summary: `Auto-synced ${groupCommits.length} live git commits directly from GitHub repository Prince364133/kridaz.`,
        details: groupCommits.map(c => c.commit.message.replace(/\n/g, ' ')),
        deliverables: [`Live GitHub Commit Sync (${groupCommits.length} Commits)`],
        gitCommits: groupCommits.map(c => ({
          repo: "Prince364133/kridaz",
          hash: c.sha.substring(0, 7),
          date: c.commit.author.date,
          message: c.commit.message.replace(/\n/g, ' ')
        })),
        impactScore: "Critical"
      };
    });

    return liveLogs;
  } catch (err) {
    console.error('Failed to fetch live GitHub commits:', err);
    return [];
  }
}
