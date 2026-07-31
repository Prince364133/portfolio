import { ExecutiveProfile, Company, Project, TeamMemberAudit, WorkLogEntry } from '../types';
import { kridazLogs } from './logs/kridazLogs';
import { bmsLogs } from './logs/bmsLogs';
import { eaOverseasLogs, solarLogs, imsLogs, meehaBrandingLogs } from './logs/otherLogs';

export const executiveProfile: ExecutiveProfile = {
  name: "Prince Kumar",
  title: "Founder, Full-Stack Engineer & Product Builder",
  masterIdentity: "Founder & Full-Stack Software Engineer & Product Builder | AI & Automation Expert & Systems Architect",
  oneLineSummary: "Founder & Systems Builder with hands-on experience designing AI-powered workflows, websites, apps, management systems, web apps, tools and building scalable digital products.",
  summary: "Entrepreneur and Full-Stack Developer with hands-on experience building education-tech platforms, AI automation systems, SaaS tools, mobile apps, enterprise dashboards, and creator-economy products. Strong focus on real-world execution, rapid iteration, scalable architectures, and monetization-ready systems. Proven ability to launch, manage, and evolve products independently across tech, business, and growth.",
  
  contact: {
    name: "Prince Kumar",
    location: "Delhi, India",
    phone: "+91-6205170591",
    email: "monsterprince3633@gmail.com",
    linkedin: "https://linkedin.com/in/prince-kumar-055950398",
    github: "https://github.com/Prince364133",
    website: "https://princegupta.web.app",
    additionalLinks: [
      { label: "consultinstaura.site", url: "https://consultinstaura.site" },
      { label: "infusionbi.com", url: "https://infusionbi.com" },
      { label: "zsnapypro.framer.website", url: "https://zsnapypro.framer.website" },
      { label: "skillyterns.odoo.com", url: "https://skillyterns.odoo.com" },
      { label: "brewnopia.odoo.com", url: "https://brewnopia.odoo.com" }
    ]
  },

  education: [
    { degree: "B.Tech in Computer Science", institution: "University/Institute", notes: "Computer Science Engineering Core" },
    { degree: "MD IT – Master Diploma in Computer Technology", notes: "Advanced Software & Computer Applications" },
    { degree: "Diploma in Computer Applications", notes: "Core Software & Applications" },
    { degree: "Senior Secondary (PCM + Computer Science & Biology)", notes: "Class 11–12 Science Focus" }
  ],

  roleTaglines: [
    { role: "AI Automation Engineer", focus: "Workflow Architect | Systems Builder" },
    { role: "AI Operations Engineer (AI Ops)", focus: "AI Systems & Automation Specialist" },
    { role: "AI Product Engineer", focus: "AI Systems & SaaS Builder" },
    { role: "Prompt Engineer (Applied / Production)", focus: "AI Systems & Workflow Builder" },
    { role: "No-Code / Low-Code Automation Specialist", focus: "n8n Automation Engineer" },
    { role: "AI Integration Engineer", focus: "Full-Stack Engineer & Systems Architect" },
    { role: "Backend Engineer", focus: "Node.js & API Systems" },
    { role: "Frontend Engineer", focus: "React & TypeScript | Product UI Specialist" },
    { role: "Full-Stack Developer", focus: "Product-Focused Software Engineer" },
    { role: "Web Application Developer", focus: "Full-Stack & Product Systems Builder" },
    { role: "Technical Product Manager", focus: "Product Engineer | Systems Builder" },
    { role: "Full Stack Developer", focus: "AI Systems Builder | Startup Founder" }
  ],

  skillCategories: [
    {
      title: "Programming Languages",
      skills: ["JavaScript (ES6+)", "TypeScript", "Python", "HTML5", "CSS3", "SQL"]
    },
    {
      title: "Frontend Development",
      skills: ["React.js (with TypeScript)", "Next.js", "Tailwind CSS", "Component-based UI Architecture", "State & Props Management", "Responsive Design", "Angular (working knowledge)"]
    },
    {
      title: "Backend & System Design",
      skills: ["Node.js", "Express.js", "REST API Development", "Authentication & Authorization", "Role-Based Access Control (RBAC)", "RAG (Retrieval-Augmented Generation)", "API Architecture", "System Flow Design", "Scalable Backend Logic", "Admin Dashboards", "Data Validation & Security Basics"]
    },
    {
      title: "Databases & Storage",
      skills: ["MongoDB (schema design, indexing)", "Firebase (Auth, Firestore, Storage)", "PostgreSQL (basic)", "Local Storage & Session Handling"]
    },
    {
      title: "AI & Automation",
      skills: ["Automated Workflows", "AI API Integrations (Gemini / ChatGPT)", "Prompt Engineering (practical)", "AI Content Generation (PDFs, summaries, questions)", "AI Video, Voice & Script Generation", "Speech Synthesis & Voice Alerts", "n8n Workflow Automation", "AI Agents & Automation Pipelines", "AI Code Review & Refactoring"]
    },
    {
      title: "DevOps & Tools",
      skills: ["Website Deployment & Hosting", "Git & GitHub", "CI/CD (basic understanding)", "Domain & Server Management", "Android Studio & Android Deployment", "VS Code", "Postman", "Antigravity", "FlutterFlow", "Shopify", "Advanced Excel", "PowerBI"]
    },
    {
      title: "Payments & Integrations",
      skills: ["Razorpay Payment Gateway", "Wallet Systems (Add / Withdraw Logic)", "Transaction Logic", "QR-based Ordering Systems", "Third-party API Integrations"]
    },
    {
      title: "Product, Business & Leadership",
      skills: ["Startup Ideation & Validation", "Product Launch Execution", "MVP Building (Fast & Lean)", "Pricing Strategy (Low-cost, mass-market models)", "Market Targeting", "Feature Planning & Roadmapping", "User Flow & UX Logic", "Feedback-Driven Iteration", "Admin & Analytics Design", "Online & Offline Tutoring Models", "Learning Management Systems (LMS)", "Teacher-Student Matching Systems", "Curriculum-based Content Structuring", "Team Hiring & Management", "Client Handling & Sales Support", "Training & Mentorship", "SOP Design & Execution", "Founder-Level Decision Making"]
    },
    {
      title: "Content, Branding & Growth",
      skills: ["YouTube Educational Content Creation", "Script Writing & Topic Research", "Reaction & Commentary Videos", "Short-form & Long-form Content Strategy", "Personal Brand Building", "EdTech Brand Development (SnapShiksha)", "Platform Growth Strategy", "Meta Ads (execution-level)", "YouTube Growth & Automation", "PR & Influencer Marketing", "Funnels & Lead Automation", "Community Growth Strategy"]
    }
  ],

  enterpriseCluster: [
    { name: "Enterprise Job Listing & Recruitment Platform", category: "Enterprise HR Tech", description: "Recruitment portal with candidate management, screening pipelines, and role analytics." },
    { name: "Enterprise CRM & Automation Platform", category: "Enterprise SaaS", description: "Client relationship platform with lead tracking, deal pipelines, and automated communications." },
    { name: "Work Progress Tracker", category: "Operations", description: "Internal progress tracker with RBAC, real-time activity logging, and operational analytics." },
    { name: "Corporate Website Revamp & Compliance Dashboard (Infusion BI)", category: "Business Intelligence", description: "Enterprise dashboard for compliance monitoring, corporate analytics, and BI integration.", status: "infusionbi.com" },
    { name: "Boostify AI-Driven Lead Management Dashboard", category: "AI Lead Management", description: "AI-driven lead management dashboard with dynamic capture and engagement funnels." },
    { name: "SnapyBot — AI Restaurant Service Robot", category: "Robotics & Hardware AI", description: "Autonomous restaurant service robot featuring SLAM & LIDAR navigation, conversational AI ordering, multi-tray delivery, and Robot-as-a-Service (RaaS) subscription model.", status: "Ideation Phase" }
  ],

  otherProducts: [
    "SnapKart — E-Commerce & Delivery Platform",
    "TaskMate — Student Task Marketplace",
    "GigLynk — Freelance & Business Networking Platform",
    "Internal Management System (IMS)",
    "Learning Management System (LMS)",
    "E-Commerce Platform (Store + Admin)",
    "Wallet-Based Coin Game",
    "Time Manager & Focus Timer Apps",
    "Flashcard Editor with Formatting Preservation",
    "Winner Selection & Admin-Controlled Tools"
  ],

  softSkills: [
    "Extreme Self-Learning Ability",
    "Rapid Execution",
    "Problem-Solving Under Constraints",
    "Solo Product Ownership",
    "Decision Making Under Pressure",
    "Long-Term Vision with Short-Term Action",
    "Comfortable with ambiguity & early-stage chaos"
  ],

  stats: {
    totalProjects: 28,
    teamMembersAudited: 8,
    monthsLogged: 12,
    deliverablesCompleted: 124
  }
};

// Primary Corporate Employment Companies
export const corporateCompanies: Company[] = [
  {
    id: "saavik",
    name: "Saavik Solutions Inc.",
    roleTitle: "Head of Engineering / Lead Engineer & Product Strategist",
    period: "Feb 23, 2026 – Present",
    type: "Operational Client & Engineering Lead (Asset Assignment)",
    summary: "Joined on February 23rd, 2026. Leading technical operations, monorepo system architecture, UI/UX strategy, and engineering management across flagship sports tech (Kridaz.com, BMS), overseas education (EA Overseas), and AI platforms.",
    keyContributions: [
      "Onboarded Feb 23, 2026: Conducted comprehensive technical audit across 8 developers/designers",
      "Transformed EA Overseas from an unstructured concept into Version 1 Live Launch on March 25, 2026",
      "Led end-to-end web UI/UX redesign and Flutter mobile app screen approvals on BookMySportz (BMS)",
      "Formulated BMS 1-Week Action Plan, Emergency Execution Plan, and Master Engineering Timeline",
      "Architected Kridaz.com sports platform (Initiated May 3rd, 2026, scaled through July 2026)"
    ],
    projectIds: ["kridaz", "bms", "eaoversseas", "ims"],
    logoBadge: "SS"
  },
  {
    id: "esa",
    name: "ESA Consulting / Meeha Finserve Collaboration",
    roleTitle: "Lead Technical Consultant & Full Stack Developer",
    period: "Feb 23, 2026 – Present",
    type: "Enterprise Consulting & Technical Leadership",
    summary: "Enterprise consulting partnership delivering high-level technical leadership, product strategy, and custom web applications for client partnerships including Meeha Finserve.",
    keyContributions: [
      "Engineered Meeha Finserve Solar Division Website to 100% completion with full source code handover in March 2026",
      "Authored Product Requirements Document (PRD) for Renewable Energy / Solar Web Platform",
      "Developed personal branding pipeline, monthly content calendar, and video scripts for Meeha Finserve owner",
      "Engineered Infusion BI Corporate Compliance Dashboard at infusionbi.com"
    ],
    projectIds: ["solar", "meeha-branding", "infusionbi-dashboard"],
    logoBadge: "ESA"
  },
  {
    id: "instaura",
    name: "Instaura Consulting",
    roleTitle: "Full Stack Developer",
    period: "December 2026",
    type: "Enterprise Consulting & Startup Audit Platform",
    summary: "Built heavy enterprise-level platform consultinstaura.site featuring a startup validating software where investors evaluate funding based on automated profile audits.",
    keyContributions: [
      "Built production enterprise platform consultinstaura.site",
      "Engineered startup validation software auditing profile metrics for investors",
      "Implemented full stack React/Node architecture with secure API endpoints"
    ],
    projectIds: ["instaura-software"],
    logoBadge: "IC",
    websiteUrl: "https://consultinstaura.site"
  }
];

// Independent Startup Ventures & Client Work
export const ventureCompanies: Company[] = [
  {
    id: "snapshiksha",
    name: "SnapShiksha",
    roleTitle: "Founder & Product Builder",
    period: "Jan 2024 – Present (Temporarily Paused)",
    type: "Flagship EdTech Startup — On-Demand Tutoring Marketplace",
    summary: "On-demand home & online tutoring platform connecting Indian students with tutors in under 30 minutes with ₹99/hour pricing.",
    keyContributions: [
      "Designed & built student/teacher platforms, booking & matching engine, admin panels",
      "Implemented ₹99/hour pricing model with Razorpay & wallet add/withdraw transaction logic",
      "Built REST APIs, RBAC (Admin, Teacher, Student), and React/TypeScript frontend",
      "Integrated AI-assisted content workflows aligned with curriculum structure",
      "Status: Core Business (Temporarily Paused)"
    ],
    projectIds: ["snapshiksha-app"],
    logoBadge: "SS"
  },
  {
    id: "hubsnap",
    name: "Hubsnap Creator OS",
    roleTitle: "Founder — Creator OS Architect",
    period: "2024 – Present",
    type: "AI-Powered Creator OS for YouTube & Instagram",
    summary: "Serious active product automating end-to-end video production: script generation → voice synthesis (TTS) → image gen → metadata → scheduling.",
    keyContributions: [
      "Architected multi-step automation using Gemini API, n8n, Firebase, and Google Drive",
      "Designed production-grade chained prompt frameworks enforcing structured JSON outputs",
      "Implemented usage-based subscription billing with real-time API cost enforcement",
      "Built admin dashboards for workflow health tracking, failure retries, and analytics"
    ],
    projectIds: ["hubsnap-os"],
    logoBadge: "HC"
  },
  {
    id: "zsnapypro",
    name: "ZSnapyPro Agency",
    roleTitle: "Founder & Technical Director",
    period: "2024 – Present (Closed Business)",
    type: "AI Automation, Development & Growth Agency",
    summary: "Built an agency delivering AI chatbots, calling agents, social automation pipelines, apps, and websites for clients globally.",
    keyContributions: [
      "Productionized AI-generated codebases and designed scalable backend architectures",
      "Led distributed teams of developers, editors, and sales specialists",
      "Executed founder-enablement programs and service catalogs"
    ],
    projectIds: ["autoshort-studio", "boostify-dashboard"],
    logoBadge: "ZP",
    websiteUrl: "https://zsnapypro.framer.website"
  },
  {
    id: "freelance",
    name: "Software Developer (Projects & Freelance)",
    roleTitle: "Software Developer & Systems Builder",
    period: "2023 – Present",
    type: "Independent Client Solutions",
    summary: "Delivered freelance contract projects across LMS, IMS, CRM, QR ordering systems, ride-booking apps, and SaaS platforms (Working since 2023).",
    keyContributions: [
      "Built JoinCab ride-booking mobile app using FlutterFlow & Firebase",
      "Engineered BRDL-AI featuring 50+ AI tools for students & teachers",
      "Developed QR-Based Restaurant POS & Ordering Web App with real-time analytics",
      "Built AI Content Generator platform converting curriculum topics into structured summaries & PDFs"
    ],
    projectIds: ["joincab", "brdl-ai", "qr-restaurant", "ai-content-gen"],
    logoBadge: "FL"
  }
];

export const companies: Company[] = [...corporateCompanies, ...ventureCompanies];

// Master 28 Projects Catalog
export const projects: Project[] = [
  // 1. SPORTS TECH
  {
    id: "kridaz",
    name: "Kridaz.com",
    companyId: "saavik",
    tagline: "Next-Gen AI & SEO Optimized Sports Performance & Community Platform",
    role: "Head of Engineering & Lead Architect",
    startDate: "May 3, 2026",
    status: "Scaling",
    githubUrl: "https://github.com/Prince364133/kridaz",
    techStack: ["Next.js", "TypeScript", "TailwindCSS v4", "JSON-LD (AI Search)", "OpenGraph SEO", "Capacitor", "Prisma", "Redis", "Node.js"],
    description: "Flagship sports analytics and community web & mobile application built with advanced Generative Engine Optimization (GEO), structured schema markup, Capacitor Android native builds, and seamless user experiences.",
    keyAchievments: [
      "Initiated project development on May 3rd, 2026 as primary architectural focus",
      "Implemented comprehensive Kridaz SEO Playbook with JSON-LD AI search optimization",
      "Pushed 1000+ commits through July 2026 across Android Capacitor release, Redis connection resilience, and full-screen payment processing overlays",
      "Built high-performance dynamic page rendering, hardware back navigation, and responsive mobile layouts"
    ]
  },
  {
    id: "bms",
    name: "BookMySportz (BMS)",
    companyId: "saavik",
    tagline: "Comprehensive Sports Venue Booking, Player Matching & Vendor Platform",
    role: "Lead Engineer & Product Strategist",
    startDate: "Feb 23, 2026",
    status: "In Progress",
    githubUrl: "https://github.com/saavik-solutions/bms-monorepo",
    techStack: ["Next.js", "Express.js", "Prisma", "PostgreSQL", "Flutter", "TailwindCSS", "Razorpay", "Supabase"],
    description: "Multi-tenant sports venue booking ecosystem enabling venue booking, player-versus-player matchmaking, coaching bookings, live chat, digital wallet with karma points, and vendor admin management.",
    keyAchievments: [
      "Executed complete UI/UX web redesign and homepage iteration aligned with brand direction",
      "Designed UI screens for Flutter-based mobile app (Android & iOS) with stakeholder sign-off",
      "Identified and resolved backend infrastructure and cloud deployment loops with Srikar & Shiva",
      "Architected 500 minimum coin balance subscription wallet mechanism and vendor payout flows"
    ]
  },

  // 2. EDTECH PLATFORMS
  {
    id: "snapshiksha-app",
    name: "SnapShiksha EdTech Platform",
    companyId: "snapshiksha",
    tagline: "On-Demand Home & Online Tutoring Marketplace (<30 Min Tutor Match)",
    role: "Founder & Full-Stack Developer",
    startDate: "Jan 2024",
    status: "Scaling",
    techStack: ["React.js", "TypeScript", "Node.js", "Express", "MongoDB", "Razorpay"],
    description: "On-demand tutoring platform connecting students with tutors in under 30 minutes, featuring ₹99/hr pricing, wallet billing, and RBAC.",
    keyAchievments: [
      "Architected end-to-end platform independently",
      "Built wallet billing logic, matching algorithm, and analytics dashboards"
    ]
  },
  {
    id: "brdl-ai",
    name: "BRDL-AI Educational Platform",
    companyId: "freelance",
    tagline: "50+ AI Tools for Students & Teachers (NCERT Aligned)",
    role: "Full Stack AI Developer",
    startDate: "2024",
    status: "Live v1",
    techStack: ["React.js", "Node.js", "Gemini API", "PDF Generation"],
    description: "Comprehensive WhatsApp-like chat & educational system with 50+ AI tools generating curriculum summaries, practice questions, and multilingual AI PDFs (English, Hindi, Sanskrit, Urdu, Maths).",
    keyAchievments: [
      "Built NCERT-aligned prompt templates supporting English, Hindi, Sanskrit, Urdu, Maths",
      "Implemented separate Teacher Space and Student Space modules"
    ]
  },
  {
    id: "ai-content-gen",
    name: "AI Content Generator Platform",
    companyId: "freelance",
    tagline: "Multilingual Curriculum AI Generator for Summaries, Questions & PDFs",
    role: "Full Stack Developer",
    startDate: "2026",
    status: "Completed",
    techStack: ["React.js", "Node.js", "Gemini API", "ChatGPT API", "PDF Generation"],
    description: "Platform generating NCERT-formatted questions, summaries, and PDF exports across class, subject, and chapter.",
    keyAchievments: [
      "Built structured prompt validation and retry pipelines",
      "Implemented dynamic forms and multilingual PDF export engine"
    ]
  },
  {
    id: "lms-system",
    name: "Learning Management System (LMS)",
    companyId: "freelance",
    tagline: "Online & Offline Course Structuring & Student Progress Engine",
    role: "Full Stack Developer",
    startDate: "2023",
    status: "Completed",
    techStack: ["React.js", "Node.js", "MongoDB", "Express"],
    description: "Comprehensive LMS platform enabling course upload, curriculum structuring, student progress tracking, and automated quiz evaluations.",
    keyAchievments: [
      "Designed curriculum structuring logic for schools and online academies",
      "Built student progress tracking analytics dashboard"
    ]
  },

  // 3. CREATOR ECONOMY & AI SAAS
  {
    id: "hubsnap-os",
    name: "Hubsnap Creator OS",
    companyId: "hubsnap",
    tagline: "AI-Powered YouTube & Instagram Video Automation Operating System",
    role: "Founder & AI Architect",
    startDate: "2024",
    status: "Live v1",
    techStack: ["Gemini API", "n8n", "Firebase", "React", "Node.js", "Google Drive"],
    description: "Automated video production OS performing script generation, TTS voiceover, image synthesis, metadata, and auto-scheduling.",
    keyAchievments: [
      "Built chained prompt pipelines with strict JSON schema outputs",
      "Implemented real-time API cost enforcement and failure fallback logic"
    ]
  },
  {
    id: "autoshort-studio",
    name: "AutoShort Studio SaaS",
    companyId: "zsnapypro",
    tagline: "AI Video Clipping & YouTube Auto-Publishing Platform",
    role: "Product Builder",
    startDate: "2024",
    status: "Completed",
    techStack: ["Gemini API", "FFmpeg", "Node.js", "OAuth 2.0", "React"],
    description: "SaaS platform converting long-form videos into short clips using AI, FFmpeg, Gemini API, OAuth-based YouTube publishing, and async queues.",
    keyAchievments: [
      "Integrated FFmpeg clipping with AI video processing",
      "Implemented async background processing queue and OAuth YouTube uploading"
    ]
  },
  {
    id: "eaoversseas",
    name: "EA Overseas",
    companyId: "saavik",
    tagline: "Global Education Consultancy & AI Data Collection Platform",
    role: "Lead Engineer & Product Strategist",
    startDate: "Feb 23, 2026",
    status: "Live v1",
    githubUrl: "https://github.com/saavik-solutions/EAOverseas",
    techStack: ["React.js", "Next.js", "Node.js", "PostgreSQL", "TailwindCSS"],
    description: "International study abroad portal connecting students with counselors & universities. Transformed an unstructured concept into Version 1 Live Launch on March 25, 2026.",
    keyAchievments: [
      "Defined complete system architecture from scratch (Student Dashboard, Counselor Dashboard, Super Admin, Landing Page, Community Module)",
      "Official Version 1 Live Launch on March 25, 2026",
      "Developing University Seekers Module & personalized university matching"
    ]
  },
  {
    id: "ai-shorts-gen",
    name: "AI YouTube Shorts Generator",
    companyId: "zsnapypro",
    tagline: "Automated Short-Form Video Creation & Captioning Engine",
    role: "AI Developer",
    startDate: "2024",
    status: "Completed",
    techStack: ["Python", "OpenAI API", "FFmpeg", "Whisper TTS"],
    description: "Script-to-video pipeline auto-generating animated captions, B-roll images, and background audio for viral shorts.",
    keyAchievments: [
      "Integrated Whisper speech recognition for precise word-by-word caption timing"
    ]
  },

  // 4. E-COMMERCE & MARKETPLACES
  {
    id: "snapkart",
    name: "SnapKart — E-Commerce & Delivery Platform",
    companyId: "freelance",
    tagline: "Multi-Vendor Store & Local Delivery Web Application",
    role: "Full Stack Developer",
    startDate: "2024",
    status: "Completed",
    techStack: ["React.js", "Node.js", "Express", "MongoDB", "Razorpay"],
    description: "Full-stack e-commerce marketplace featuring product catalog, cart checkout, order tracking, and vendor admin panels.",
    keyAchievments: [
      "Engineered multi-vendor product categorization and order dispatch workflows"
    ]
  },
  {
    id: "taskmate",
    name: "TaskMate — Student Task Marketplace",
    companyId: "freelance",
    tagline: "Peer-to-Peer Task & Micro-Gigs Marketplace for Campus Students",
    role: "Full Stack Developer",
    startDate: "2024",
    status: "Completed",
    techStack: ["React.js", "Firebase", "TailwindCSS", "Node.js"],
    description: "Peer-to-peer micro-task platform allowing students to post and fulfill academic help and local campus tasks.",
    keyAchievments: [
      "Built real-time task bidding system and escrow wallet authorization"
    ]
  },
  {
    id: "giglynk",
    name: "GigLynk — Freelance & Business Networking Platform",
    companyId: "freelance",
    tagline: "Professional Networking & Client Project Matching Platform",
    role: "Full Stack Developer",
    startDate: "2024",
    status: "Completed",
    techStack: ["React.js", "Node.js", "PostgreSQL", "GraphQL"],
    description: "Business network connecting freelancers with clients, featuring portfolio showcases and contract proposals.",
    keyAchievments: [
      "Designed GraphQL schema for developer portfolio search and skills filtering"
    ]
  },

  // 5. ENTERPRISE SYSTEMS & CRMs
  {
    id: "recruitment-platform",
    name: "Enterprise Job Listing & Recruitment Platform",
    companyId: "saavik",
    tagline: "Enterprise Candidate Tracking & HR Screening Portal",
    role: "Systems Architect",
    startDate: "2024",
    status: "Completed",
    techStack: ["React.js", "Node.js", "PostgreSQL", "RBAC"],
    description: "Recruitment portal featuring candidate application tracking, resume screening pipelines, and HR analytics.",
    keyAchievments: [
      "Built multi-stage hiring pipeline with recruiter role permissions"
    ]
  },
  {
    id: "enterprise-crm",
    name: "Enterprise CRM & Automation System",
    companyId: "saavik",
    tagline: "Client Lead Management & Automated Communications Platform",
    role: "Backend Lead",
    startDate: "2024",
    status: "Completed",
    techStack: ["Node.js", "Express", "MongoDB", "Webhooks"],
    description: "CRM platform managing client deals, lead scoring, and automated email/SMS follow-up workflows.",
    keyAchievments: [
      "Implemented automated lead scoring algorithm and CRM webhooks"
    ]
  },
  {
    id: "progress-tracker",
    name: "Work Progress Tracker (RBAC & Analytics)",
    companyId: "saavik",
    tagline: "Internal Developer Productivity & Task Logging Framework",
    role: "Lead Strategist",
    startDate: "Feb 23, 2026",
    status: "In Progress",
    techStack: ["TypeScript", "React", "Node.js", "RBAC"],
    description: "Internal progress tracker featuring role-based access control, real-time activity logging, and developer velocity analytics.",
    keyAchievments: [
      "Structured task restriction guidelines across 8 audited team members"
    ]
  },
  {
    id: "boostify-dashboard",
    name: "Boostify AI-Driven Lead Management Dashboard",
    companyId: "zsnapypro",
    tagline: "AI Funnel Analytics & Lead Engagement Platform",
    role: "Product Builder",
    startDate: "2024",
    status: "Completed",
    techStack: ["React.js", "TailwindCSS", "Node.js", "Gemini API"],
    description: "Lead management dashboard analyzing lead response times and automating conversational follow-ups.",
    keyAchievments: [
      "Built real-time lead analytics graphs and AI engagement scoring"
    ]
  },
  {
    id: "infusionbi-dashboard",
    name: "Corporate Website Revamp & Compliance Dashboard (Infusion BI)",
    companyId: "esa",
    tagline: "Enterprise Compliance & Corporate Analytics Dashboard",
    role: "Full Stack Developer",
    startDate: "2026",
    status: "Live v1",
    liveUrl: "https://infusionbi.com",
    techStack: ["React.js", "TypeScript", "TailwindCSS", "PowerBI"],
    description: "Enterprise compliance dashboard for corporate monitoring, regulatory analytics, and BI integration at infusionbi.com.",
    keyAchievments: [
      "Engineered corporate compliance reporting UI and PowerBI data visualization embed"
    ]
  },
  {
    id: "instaura-software",
    name: "Instaura Startup Auditor & Web Platform",
    companyId: "instaura",
    tagline: "Enterprise Startup Funding Validation Engine & Corporate Platform",
    role: "Full Stack Developer",
    startDate: "Dec 2026",
    status: "Live v1",
    liveUrl: "https://consultinstaura.site",
    techStack: ["React.js", "Node.js", "Express", "PostgreSQL", "TailwindCSS"],
    description: "Enterprise software enabling investors to validate startup funding requirements based on automated metric and profile audits.",
    keyAchievments: [
      "Built and deployed consultinstaura.site",
      "Engineered automated audit evaluation logic for investor verification"
    ]
  },
  {
    id: "solar",
    name: "Meeha Finserve — Solar Division Website",
    companyId: "esa",
    tagline: "Commercial Solar Energy Platform & Calculator Module",
    role: "Full Stack Developer",
    startDate: "March 2026",
    status: "Completed",
    techStack: ["React.js", "TypeScript", "TailwindCSS", "Node.js"],
    description: "Commercial solar web application developed for Meeha Finserve / ESA Collaboration featuring Landing Page, Solar Calculator Module, Services, and full source code handover in March 2026.",
    keyAchievments: [
      "100% completed & delivered all pages (Landing, Home, About, Services, Calculator, Contact)",
      "Official full source code handover completed to Meeha Finserve"
    ]
  },
  {
    id: "meeha-branding",
    name: "Meeha Finserve — Personal Branding Initiative",
    companyId: "esa",
    tagline: "Strategy, Content Calendar & Video Script Pipeline for Company Owner",
    role: "Strategy & Content Lead",
    startDate: "March 2026",
    status: "Completed",
    techStack: ["Content Strategy", "Brand Architecture", "Script Writing", "Multi-Channel Pipeline"],
    description: "Comprehensive personal brand content strategy, monthly content calendar, and video script pipeline built for Meeha Finserve owner.",
    keyAchievments: [
      "Authored custom video script library tailored to company owner voice",
      "Built multi-channel social branding distribution strategy"
    ]
  },
  {
    id: "ims",
    name: "IMS - Intelligence Management System",
    companyId: "saavik",
    tagline: "Self-Owned Intellectual Property (40+ Enterprise Modules Designed)",
    role: "Founder / Product Owner / Lead Engineer",
    startDate: "Feb 23, 2026",
    status: "In Progress",
    githubUrl: "https://github.com/Prince364133/ims-test",
    techStack: ["TypeScript", "React", "Node.js", "AI Interviewer", "n8n", "RBAC"],
    description: "Self-owned intellectual property (retaining 100% IP ownership) featuring 40+ structured modules across CRM, HR, AI Interviewer, AI Email, and Vendor Marketplace.",
    keyAchievments: [
      "Designed and structured 40+ core business & AI modules",
      "Actively developing Vendor Marketplace Module and deployment stability"
    ]
  },

  // 6. UTILITY, MOBILE & HARDWARE AI
  {
    id: "joincab",
    name: "JoinCab Mobile App",
    companyId: "freelance",
    tagline: "Long-Distance Ride-Booking Mobile Application",
    role: "Mobile App Developer",
    startDate: "2024",
    status: "Completed",
    techStack: ["FlutterFlow", "Firebase", "Firestore", "Push Notifications"],
    description: "Mobile ride-sharing platform with location search, user subscriptions, and admin control panels.",
    keyAchievments: [
      "Designed Firestore data models and real-time ride workflows",
      "Prepared production builds for Google Play Store submission"
    ]
  },
  {
    id: "qr-restaurant",
    name: "QR-Based Restaurant POS & Ordering System",
    companyId: "freelance",
    tagline: "Table-Wise QR Code Ordering & Real-Time Analytics Web App",
    role: "Full Stack Developer",
    startDate: "2026",
    status: "Completed",
    techStack: ["React.js", "Node.js", "MongoDB", "Express"],
    description: "Contactless QR dining solution with live order tracking, admin dashboards, and cash/online payment analytics.",
    keyAchievments: [
      "Built real-time order processing and kitchen dispatch dashboard"
    ]
  },
  {
    id: "snapybot",
    name: "SnapyBot — AI Restaurant Service Robot",
    companyId: "freelance",
    tagline: "Autonomous Navigation Robot with Conversational AI Ordering (RaaS Model)",
    role: "Robotics & Hardware AI Architect",
    startDate: "2026",
    status: "In Progress",
    techStack: ["SLAM", "LIDAR", "Conversational AI", "WhatsApp API", "Python"],
    description: "Autonomous restaurant service robot concept featuring SLAM & LIDAR navigation, multi-tray delivery, conversational ordering, and Robot-as-a-Service (RaaS) subscription model.",
    keyAchievments: [
      "Designed LIDAR navigation pathfinding logic and multi-tray delivery mechanism",
      "Structured WhatsApp CRM integration for customer feedback"
    ]
  },
  {
    id: "coin-game",
    name: "Wallet-Based Coin Game",
    companyId: "freelance",
    tagline: "Interactive Reward & Digital Wallet Coin Game Engine",
    role: "Full Stack Developer",
    startDate: "2024",
    status: "Completed",
    techStack: ["JavaScript", "HTML5 Canvas", "Node.js", "Razorpay"],
    description: "Interactive browser game with coin balance tracking, reward unlocks, and wallet deposit/withdrawal logic.",
    keyAchievments: [
      "Implemented cheat-proof server-side coin validation logic"
    ]
  },
  {
    id: "focus-timer",
    name: "Time Manager & Focus Timer Apps",
    companyId: "freelance",
    tagline: "Productivity Focus & Pomodoro Timer Suite",
    role: "Developer",
    startDate: "2024",
    status: "Completed",
    techStack: ["React", "TypeScript", "Local Storage"],
    description: "Productivity web application with customizable work/break cycles, session analytics, and audio alerts.",
    keyAchievments: [
      "Built background audio notification and local storage persistence"
    ]
  },
  {
    id: "flashcard-editor",
    name: "Flashcard Editor",
    companyId: "freelance",
    tagline: "Rich Text Flashcard Creation Tool with Formatting Preservation",
    role: "Developer",
    startDate: "2024",
    status: "Completed",
    techStack: ["React", "Draft.js", "CSS"],
    description: "Study tool for students to create, edit, and quiz flashcards with bolding, code syntax, and image support.",
    keyAchievments: [
      "Preserved complex text formatting across export and import modes"
    ]
  },
  {
    id: "winner-selector",
    name: "Winner Selection & Admin-Controlled Tools",
    companyId: "freelance",
    tagline: "Fair Random Selector & Event Giveaway Tools",
    role: "Developer",
    startDate: "2024",
    status: "Completed",
    techStack: ["JavaScript", "HTML5", "CSS3"],
    description: "Admin tool for running contest giveaways, random winner selection, and verified participant logs.",
    keyAchievments: [
      "Built cryptographic random selection for transparent giveaway results"
    ]
  }
];

export const teamAudits: TeamMemberAudit[] = [
  {
    name: "Srikar K",
    role: "Backend Lead Developer",
    project: "BMS (BookMySportz)",
    joinDate: "Prior to Feb 2026",
    employmentType: "Full Time / Core Developer",
    availability: "Full Time",
    primarySkills: ["Node.js", "Express.js", "PostgreSQL", "MongoDB", "Prisma ORM", "REST APIs"],
    secondarySkills: ["Microservices", "System Design", "AWS"],
    learningGoals: ["Advanced Cloud Architecture", "DevOps Pipelines"],
    blockers: "Lacking infrastructure documentation and stuck in cloud deployment loops.",
    restrictedTasks: "Standalone DevOps setup without senior cloud guidance."
  },
  {
    name: "Prasenjeet Yadav",
    role: "Frontend Developer",
    project: "EA Overseas & BMS Refinement",
    joinDate: "December 2024",
    employmentType: "Full Time",
    availability: "8-10 Hours / Day",
    primarySkills: ["React.js", "Next.js", "JavaScript (ES6+)", "Debugging", "Performance Optimization"],
    secondarySkills: ["Turborepo", "Backend Architecture Design"],
    learningGoals: ["Advanced React Patterns", "Full-Stack Integration Workflows"],
    blockers: "Requires backend API documentation and spec clarity for seamless integration.",
    restrictedTasks: "Independent complex backend API design."
  },
  {
    name: "J Manikanth Reddy",
    role: "Backend Developer",
    project: "EA Overseas",
    joinDate: "Feb 10, 2026",
    employmentType: "Intern",
    availability: "4 Hours Minimum (Evening / 8 PM)",
    primarySkills: ["C++", "MERN Stack", "PostgreSQL", "TypeScript"],
    secondarySkills: ["Turborepo", "Microservices", "System Design"],
    learningGoals: ["Cloud Integration", "Production API Scaling"],
    blockers: "Struggles with cloud integration and new tech stack learning curve.",
    restrictedTasks: "End-to-end cloud infrastructure & workflow design."
  },
  {
    name: "Katta Manish Goud",
    role: "Full Stack Developer",
    project: "BMS (BookMySportz)",
    joinDate: "Feb 2026",
    employmentType: "Intern",
    availability: "3 Hours Minimum",
    primarySkills: ["React.js", "Next.js", "TypeScript", "Node.js", "MongoDB", "Supabase", "Twilio"],
    secondarySkills: ["PostgreSQL", "Async Background Jobs", "AI/ML"],
    learningGoals: ["AWS Cloud Deployment"],
    blockers: "Requires initial discovery time when inheriting pre-existing codebase components.",
    restrictedTasks: "Repetitive low-impact administrative tasks."
  },
  {
    name: "Sampad",
    role: "UI/UX & Social Media Designer",
    project: "BMS & EA Overseas",
    joinDate: "July 2024",
    employmentType: "Full Time",
    availability: "10+ Hours (Night Schedule)",
    primarySkills: ["Figma", "Adobe Photoshop", "Social Media Graphics", "UI Wireframing"],
    secondarySkills: ["AI Creative Tools"],
    learningGoals: ["Design System Component Governance"],
    blockers: "Non-coder; relies on clear developer component requirements.",
    restrictedTasks: "Frontend code implementation."
  },
  {
    name: "Shiva",
    role: "App & ML Developer",
    project: "BMS (Nearby Players, Profile, Matching)",
    joinDate: "September 2024",
    employmentType: "Intern / Part-Time",
    availability: "3 Hours (Evening / 9 PM)",
    primarySkills: ["FastAPI", "Flask", "Python", "ML / Deep Learning", "Transformers", "React", "TypeScript", "C/Java"],
    secondarySkills: ["Vector DBs (Neo4j)", "Agentic Workflows (LangChain, LangGraph)", "AWS/GCP"],
    learningGoals: ["Advanced Quantization & INT TVM compilation"],
    blockers: "Limited daily hours due to evening availability.",
    restrictedTasks: "Monolithic frontend UI maintenance."
  },
  {
    name: "Vikas Mada",
    role: "Mobile App Developer",
    project: "BMS Flutter Application",
    joinDate: "Feb 2026",
    employmentType: "Full Time / Developer",
    availability: "Full Time",
    primarySkills: ["Flutter", "Dart", "Mobile UI Layouts"],
    secondarySkills: ["State Management Patterns"],
    learningGoals: ["Riverpod State Management Architecture"],
    blockers: "Transitioning 10-12 Flutter screens to Riverpod architecture.",
    restrictedTasks: "Backend DB schema migrations."
  },
  {
    name: "Vamshidhar",
    role: "Frontend Engineer",
    project: "BMS Marketplace & Grounds",
    joinDate: "Feb 2026",
    employmentType: "Developer",
    availability: "Standard Hours",
    primarySkills: ["React", "UI Components", "HTML/CSS"],
    secondarySkills: ["API Integration"],
    learningGoals: ["Vendor API Data Integration"],
    blockers: "Requires backend marketplace endpoints from Srikar.",
    restrictedTasks: "Database migrations."
  }
];

// Clean Work Logs Export (Combined from modular project log files)
export const workLogs: WorkLogEntry[] = [
  ...kridazLogs,
  ...bmsLogs,
  ...eaOverseasLogs,
  ...solarLogs,
  ...imsLogs,
  ...meehaBrandingLogs
];
