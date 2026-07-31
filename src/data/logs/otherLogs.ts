import { WorkLogEntry } from '../../types';

export const eaOverseasLogs: WorkLogEntry[] = [
  {
    id: "log-ea-overseas-launch",
    date: "2026-03-25",
    month: "March 2026",
    week: "Week 4 (Mar 22 - Mar 28, 2026)",
    title: "Official Version 1 Live Launch of EA Overseas Platform",
    category: "feature",
    companyId: "saavik",
    projectId: "eaoversseas",
    summary: "Transformed an unstructured concept with zero technical roadmap into a live, production-grade Version 1 platform on March 25, 2026.",
    details: [
      "Defined complete system architecture from scratch (Student Dashboard, Counselor Dashboard, Super Admin, Landing Page)",
      "Built Global Guidance interaction layer, Community Module, and University Discovery System",
      "Launched Version 1 live to clients on March 25, 2026",
      "Initiated development on post-launch University Seekers Module and UI/UX enhancements"
    ],
    deliverables: ["EA Overseas Live V1 Platform", "University Discovery Engine"],
    impactScore: "Critical"
  }
];

export const solarLogs: WorkLogEntry[] = [
  {
    id: "log-mar-08",
    date: "2026-03-08",
    month: "March 2026",
    week: "Week 2 (Mar 1 - Mar 7, 2026)",
    title: "ESA Consulting Renewable Energy PRD & Strategy",
    category: "strategy",
    companyId: "esa",
    projectId: "solar",
    summary: "Authored full Product Requirements Document (PRD) for Renewable Energy Website for ESA Consulting / Meeha Finserve.",
    details: [
      "Structured full PRD for commercial solar web platform including ROI calculators and lead capture workflows",
      "Aligned dual-company strategy managing deliverables for both ESA Consulting and Saavik Solutions",
      "Completed 13-day onboarding and discovery phase report"
    ],
    deliverables: ["Product Requirements Document (PRD) Renewable Energy Website.docx"],
    impactScore: "Strategic"
  },
  {
    id: "log-meeha-solar-delivery",
    date: "2026-03-30",
    month: "March 2026",
    week: "Week 4 (Mar 22 - Mar 31, 2026)",
    title: "Meeha Finserve Solar Division Website Completion & Full Handover",
    category: "deliverable",
    companyId: "esa",
    projectId: "solar",
    summary: "Completed 100% of website development for Meeha Finserve Solar Division with full source code handover.",
    details: [
      "Developed all pages: Landing Page, Home Page, About Page, Services Page, Calculator Module, and Contact Page",
      "Handed over complete source code and deployment documentation to Meeha Finserve",
      "Achieved 100% client sign-off on commercial solar web application"
    ],
    deliverables: ["Full Website Source Code Handover", "Solar ROI Calculator Module"],
    impactScore: "Critical"
  }
];

export const imsLogs: WorkLogEntry[] = [
  {
    id: "log-ims-architecture",
    date: "2026-04-08",
    month: "April 2026",
    week: "Week 2 (Apr 8 - Apr 14, 2026)",
    title: "IMS 40+ Enterprise Module Structuring & Vendor Marketplace",
    category: "architecture",
    companyId: "saavik",
    projectId: "ims",
    summary: "Designed and structured 40+ enterprise modules for self-owned Intelligence Management System (IMS).",
    details: [
      "Structured 40+ modules across Core Business (CRM, HR, PM), AI Features (AI Interviewer, AI Email), and App Integrations (Zoho/Odoo-like)",
      "Actively developing Vendor Marketplace Module",
      "Maintained 100% self-owned IP ownership while negotiating strategic equity partnership with Saavik / Meeha Finserve"
    ],
    deliverables: ["IMS 40-Module System Blueprint", "Vendor Marketplace Prototype"],
    impactScore: "Strategic"
  }
];

export const meehaBrandingLogs: WorkLogEntry[] = [
  {
    id: "log-meeha-branding",
    date: "2026-04-09",
    month: "April 2026",
    week: "Week 2 (Apr 8 - Apr 14, 2026)",
    title: "Meeha Finserve Personal Branding Strategy & Script Pipeline",
    category: "strategy",
    companyId: "esa",
    projectId: "meeha-branding",
    summary: "Created comprehensive personal branding strategy, monthly content calendar, and video script pipeline for Meeha Finserve owner.",
    details: [
      "Authored custom video script library tailored to company owner brand voice",
      "Built multi-channel social branding distribution pipeline",
      "Delivered strategy framework awaiting client video recording"
    ],
    deliverables: ["Personal Branding Content Calendar", "Video Script Library"],
    impactScore: "Medium"
  }
];

export const allProjectLogs: WorkLogEntry[] = [
  ...eaOverseasLogs,
  ...solarLogs,
  ...imsLogs,
  ...meehaBrandingLogs
];
