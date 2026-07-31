export interface ContactInfo {
  name: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  website: string;
  additionalLinks: { label: string; url: string }[];
}

export interface EducationItem {
  degree: string;
  institution?: string;
  field?: string;
  notes?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface RoleTagline {
  role: string;
  focus: string;
}

export interface EnterpriseProject {
  name: string;
  category: string;
  description: string;
  tech?: string[];
  status?: string;
}

export interface TeamMemberAudit {
  name: string;
  role: string;
  project: string;
  joinDate: string;
  employmentType: string;
  availability: string;
  primarySkills: string[];
  secondarySkills: string[];
  learningGoals: string[];
  blockers: string;
  restrictedTasks: string;
  contact?: string;
}

export interface WorkLogEntry {
  id: string;
  date: string;
  month: string;
  week: string;
  title: string;
  category: 'onboarding' | 'architecture' | 'audit' | 'meeting' | 'sprint' | 'feature' | 'strategy' | 'deliverable';
  companyId: string;
  projectId: string;
  summary: string;
  details: string[];
  deliverables?: string[];
  meetingAttendees?: string[];
  gitCommits?: { repo: string; message: string; hash?: string; date?: string }[];
  impactScore?: 'High' | 'Critical' | 'Strategic' | 'Medium';
}

export interface Project {
  id: string;
  name: string;
  companyId: string;
  tagline: string;
  role: string;
  startDate: string;
  status: 'In Progress' | 'Live v1' | 'Completed' | 'Scaling' | 'Ideation Phase';
  githubUrl?: string;
  liveUrl?: string;
  techStack: string[];
  description: string;
  keyAchievments: string[];
}

export interface Company {
  id: string;
  name: string;
  roleTitle: string;
  period: string;
  type: string;
  summary: string;
  keyContributions: string[];
  projectIds: string[];
  logoBadge: string;
  websiteUrl?: string;
}

export interface ExecutiveProfile {
  name: string;
  title: string;
  masterIdentity: string;
  oneLineSummary: string;
  summary: string;
  contact: ContactInfo;
  education: EducationItem[];
  roleTaglines: RoleTagline[];
  skillCategories: SkillCategory[];
  enterpriseCluster: EnterpriseProject[];
  otherProducts: string[];
  softSkills: string[];
  stats: {
    totalProjects: number;
    teamMembersAudited: number;
    monthsLogged: number;
    deliverablesCompleted: number;
  };
}
