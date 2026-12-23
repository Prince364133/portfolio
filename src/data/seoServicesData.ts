export interface PrinceServicePage {
  slug: string;
  titleTag: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  heroSummary: string;
  proofBadge: string;
  capabilities: { num: string; title: string; detail: string }[];
  relatedCaseSlugs: string[];
  techStack: string[];
  faqs: { q: string; a: string }[];
}

export const PRINCE_SITE_URL = 'https://prince-portfolio.simplicion-com.workers.dev';

export const princeServicePages: PrinceServicePage[] = [
  {
    slug: 'ai-workflow-automation',
    titleTag: 'AI & n8n Workflow Automation Architect | Prince Kumar',
    metaDescription:
      'Production AI automation pipelines with Gemini, OpenAI, n8n, RAG, FFmpeg & WhatsApp. Proven across Hubsnap Creator OS & AutoShort Studio.',
    eyebrow: 'Service 01 · AI Systems & n8n Automation',
    h1: 'Production AI Workflows & n8n Automation Architecture',
    heroSummary:
      'I replace brittle manual media, content, and operations processes with fault-tolerant AI pipelines combining Gemini, LLM routing, n8n orchestration, FFmpeg media rendering, and structured database storage.',
    proofBadge: 'Shipped Across Hubsnap & AutoShort Studio',
    capabilities: [
      {
        num: '01',
        title: 'Multi-Step n8n & Webhook Pipelines',
        detail:
          'Connect CRMs, Google Sheets, WhatsApp APIs, payment events, and AI models with retry logic, logging, and error recovery.',
      },
      {
        num: '02',
        title: 'Generative AI Media & Content Systems',
        detail:
          'End-to-end automated scripting, multi-voice narration, dynamic FFmpeg video assembly, and multi-platform scheduling.',
      },
      {
        num: '03',
        title: 'RAG Knowledge Bases & AI Ops',
        detail:
          'Retrieval-augmented generation workflows, structured JSON extraction, and automated QA gates embedded inside existing web apps.',
      },
    ],
    relatedCaseSlugs: ['hubsnap', 'ai-team', 'snapshiksha'],
    techStack: ['n8n', 'Gemini API', 'OpenAI / RAG', 'Node.js', 'TypeScript', 'FFmpeg', 'Python'],
    faqs: [
      {
        q: 'Do you build custom code around n8n or only no-code workflows?',
        a: 'Both. I combine n8n orchestration for rapid business triggers with custom Node.js/TypeScript services, FFmpeg workers, and MongoDB/Firestore state.',
      },
    ],
  },
  {
    slug: 'zero-to-one-saas-mvp',
    titleTag: 'Zero-to-One SaaS & MVP Full-Stack Builder | Prince Kumar',
    metaDescription:
      'Go from unstructured idea to launched v1 SaaS web & Android app fast. Proven 30-day EA Overseas launch & Kridaz.com (1,000+ commits).',
    eyebrow: 'Service 02 · Zero-to-One Product Engineering',
    h1: 'Zero-to-One SaaS, Web & Android MVP Architecture',
    heroSummary:
      'Most MVPs stall because schema design, authentication, payments, and frontend UX are built in disconnected silos. I architect full-stack products from initial concept to live production launch and Android APK/Play Store builds.',
    proofBadge: '30-Day v1 Launch Proven on EA Overseas',
    capabilities: [
      {
        num: '01',
        title: 'Next.js, React & TypeScript Core',
        detail:
          'SEO-ready web applications, role-based dashboards (Student, Counselor, Owner, Admin), and fast responsive UIs.',
      },
      {
        num: '02',
        title: 'Single-Codebase Android via Capacitor',
        detail:
          'Ship native Android builds alongside your web platform without doubling frontend engineering overhead (proven through Kridaz v1.3.0).',
      },
      {
        num: '03',
        title: 'Payments, Wallets & Redis Resilience',
        detail:
          'Production Razorpay checkout integration, wallet ledgers, Prisma/MongoDB indexing, and graceful Redis failover.',
      },
    ],
    relatedCaseSlugs: ['eaoverseas', 'kridaz', 'bms'],
    techStack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Prisma', 'Capacitor Android', 'Redis', 'Razorpay'],
    faqs: [
      {
        q: 'How fast can you take an unstructured startup idea to Version 1?',
        a: 'On EA Overseas Global Education Portal, we took an unstructured multi-role concept to Version 1 live production in 30 days.',
      },
    ],
  },
  {
    slug: 'enterprise-erp-architecture',
    titleTag: 'Enterprise ERP & 40+ Module Systems Architect | Prince Kumar',
    metaDescription:
      'Custom enterprise IMS, HRMS, Billing, CRM & analytics dashboards with strict RBAC security. Proven 40+ module IMS suite & InfusionBI.',
    eyebrow: 'Service 03 · Enterprise Dashboards & ERPs',
    h1: 'Modular Enterprise ERP, HRMS & BI Systems Architecture',
    heroSummary:
      'Off-the-shelf ERPs force growing businesses into awkward workarounds. I design unified management systems spanning HRMS, billing, inventory, client portals, RBAC permissions, and real-time analytics.',
    proofBadge: '40+ Integrated Modules Shipped in IMS',
    capabilities: [
      {
        num: '01',
        title: 'Role-Based Access Control (RBAC) & Audit Trails',
        detail:
          'Granular department permissions across HR, finance, operations, and super-admin roles.',
      },
      {
        num: '02',
        title: 'Unified Billing, GST & Ledger Automation',
        detail:
          'Automated invoicing, Razorpay reconciliation, subscription tracking, and exportable financial reporting.',
      },
      {
        num: '03',
        title: 'Executive BI & Telemetry Dashboards',
        detail:
          'Clean data visualizations surfacing operational bottlenecks across multi-location teams (InfusionBI & Instaura builds).',
      },
    ],
    relatedCaseSlugs: ['ims', 'infusionbi', 'instaura'],
    techStack: ['TypeScript', 'React', 'Node.js', 'MongoDB', 'PostgreSQL', 'RBAC', 'PowerBI'],
    faqs: [
      {
        q: 'Can custom ERP modules roll out incrementally without disrupting current operations?',
        a: 'Yes. Systems are architected modularly so high-impact workflows (HRMS, billing, or CRM) go live first while legacy spreadsheets phase out safely.',
      },
    ],
  },
  {
    slug: 'fractional-engineering-leadership',
    titleTag: 'Head of Engineering & Technical Team Audit Lead | Prince Kumar',
    metaDescription:
      'Fractional Head of Engineering & technical team audits for startups. Audited 8 engineers/designers and unblocked multi-product shipping.',
    eyebrow: 'Service 04 · Engineering Leadership & Audits',
    h1: 'Technical Audits, Engineering SOPs & Head of Engineering Leadership',
    heroSummary:
      'Before hiring more developers, audit the systems and workflows already in place. At Saavik Solutions Inc., I conducted a full technical audit across 8 developers and designers, established code ownership, and turned stalled concepts into predictable weekly releases.',
    proofBadge: '8+ Builders Audited & Led @ Saavik',
    capabilities: [
      {
        num: '01',
        title: 'Skill, Codebase & Velocity Audits',
        detail:
          'Map code quality, deployment risk, and individual contributor strengths across frontend, backend, and UI/UX.',
      },
      {
        num: '02',
        title: 'Sprint Cadence & Architecture Standards',
        detail:
          'Establish TypeScript contracts, PR reviews, monorepo sharing, and staging/CI pipelines.',
      },
      {
        num: '03',
        title: 'Technical Hiring & Product Roadmapping',
        detail:
          'Evaluate technical candidates through practical code review and translate founder vision into realistic release milestones.',
      },
    ],
    relatedCaseSlugs: ['team', 'hiring', 'bms'],
    techStack: ['Turborepo', 'CI/CD', 'GitHub Actions', 'TypeScript', 'Engineering SOPs', 'Code Review'],
    faqs: [
      {
        q: 'What does an initial engineering audit cover?',
        a: 'Repository architecture, security/RBAC posture, deployment bottlenecks, individual engineer strengths, and a prioritized 30-day execution roadmap.',
      },
    ],
  },
];

export const princeSeoRouteMeta: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'PrinceProdStack — Prince Kumar | Full-Stack & AI Engineer',
    description:
      'PrinceProdStack is the engineering brand of Prince Kumar — production & full-stack software engineer shipping AI systems, SaaS & automation fast.',
  },
  '/about': {
    title: 'About PrinceProdStack (Prince Kumar) | Engineering Leadership',
    description:
      'Background of Prince Kumar (@PrinceProdStack): Head of Engineering at Saavik Solutions Inc., 28+ platforms built, 8+ builders led, and zero-to-one venture history.',
  },
  '/work': {
    title: 'Work & Case Studies | 28+ Systems Built by Prince Kumar',
    description:
      'Explore 9 flagship case studies, 3 engineering leadership playbooks, and 16 shipped systems across AI, SaaS, EdTech, SportsTech, and Enterprise ERP.',
  },
  '/contact': {
    title: 'Contact Prince Kumar | Systems Architecture & AI Consulting',
    description:
      'Hire Prince Kumar for Head of Engineering roles, full-stack SaaS MVPs, enterprise ERPs, or n8n AI workflow automation. Email or WhatsApp directly.',
  },
  '/resume': {
    title: 'Resume — Prince Kumar | Head of Engineering & Systems Architect',
    description:
      'Executive CV of Prince Kumar: experience at Saavik Solutions Inc., corporate & venture leadership, technical stack across React, Node, Python & AI.',
  },
  '/tools/ai-mvp-roi-estimator': {
    title: 'Free AI Workflow ROI & MVP Estimator | Prince Kumar',
    description:
      'Calculate weekly hours saved via n8n/Gemini automation and generate a recommended 30-day v1 SaaS tech stack blueprint.',
  },
};

export const princeArchitectureGuide = {
  slug: 'zero-to-one-saas-ai-architecture-checklist',
  titleTag: '30-Day Zero-to-One SaaS & AI Checklist | Prince Kumar',
  metaDescription:
    'Battle-tested full-stack engineering checklist for launching SaaS MVPs & AI workflows fast — RBAC, Next.js, Redis failover & Capacitor.',
  h1: '30-Day Zero-to-One SaaS & AI Systems Architecture Checklist',
  updatedDate: '2026-12-23',
  summary:
    'Distilled from launching EA Overseas from unstructured concept to Version 1 in 30 days, scaling Kridaz.com across 1,000+ commits, and shipping Hubsnap AI Creator OS.',
  rows: [
    {
      stage: 'Days 1–5 · Domain Schema & RBAC',
      risk: 'Skipping multi-role boundaries early forces costly auth rewrites before launch',
      standard: 'Lock database entities, role-based access permissions (Student/Owner/Admin), and validation contracts first',
    },
    {
      stage: 'Days 6–15 · Core Monorepo & Payment Rails',
      risk: 'Disconnected frontend/backend repos duplicate types and slow down shipping',
      standard: 'Share TypeScript types, integrate Razorpay/wallet ledgers cleanly, and add Redis failover guards',
    },
    {
      stage: 'Days 16–24 · AI Workflows & Automation',
      risk: 'Unchecked LLM outputs break downstream queues and spike API spend',
      standard: 'Enforce strict JSON schemas on Gemini/OpenAI steps, n8n retry branches, and deterministic fallbacks',
    },
    {
      stage: 'Days 25–30 · Mobile Wrapper, SEO & CI/CD',
      risk: 'Shipped SPAs fail Google indexing and Android release verification',
      standard: 'Add Capacitor Android build check, JSON-LD + prerendered routes, and automated CI deployment',
    },
  ],
};

export const princeComparisonPage = {
  slug: 'fractional-head-of-engineering-vs-dev-agency',
  titleTag: 'Head of Engineering vs Dev Agency | Prince Kumar',
  metaDescription:
    'Compare hiring a hands-on Head of Engineering & Systems Architect vs outsourcing to a traditional dev agency for zero-to-one SaaS & AI builds.',
  h1: 'Hands-On Head of Engineering vs. Traditional Dev Agency',
  updatedDate: '2026-12-23',
  tldr:
    'Outsourced agencies bill for headcount hours without owning long-term architecture or developer accountability. A hands-on Systems Architect & Head of Engineering audits your team, ships critical code directly, and leaves clean owned infrastructure.',
  rows: [
    {
      dimension: 'Code Ownership & Architecture',
      agency: 'Often fragmented across junior contractors with inconsistent conventions',
      prince: 'Unified TypeScript, Prisma/MongoDB, RBAC, and clean monorepo standards you own 100%',
    },
    {
      dimension: 'Team Accountability & Audits',
      agency: 'Rarely audits or mentors your internal developers',
      prince: 'Proven 8-developer/designer skill & codebase audit framework (Saavik Solutions Inc.)',
    },
    {
      dimension: 'Speed to Version 1',
      agency: 'Multi-month discovery phases and change-order delays',
      prince: '30-day concept-to-v1 production launch track record (EA Overseas, Kridaz.com)',
    },
    {
      dimension: 'AI & Automation Depth',
      agency: 'Basic API chat wrappers added on top',
      prince: 'Production n8n, Gemini structured JSON, RAG, and FFmpeg video pipelines in live apps',
    },
  ],
};

export interface PrinceRolePage {
  slug: string;
  titleTag: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  summary: string;
  highlights: string[];
  stack: string[];
  relatedCaseSlugs: string[];
}

export const princeRolePages: PrinceRolePage[] = [
  {
    slug: 'ai-automation-engineer-india',
    titleTag: 'AI & n8n Automation Engineer India | Prince Kumar',
    metaDescription:
      'Hire Prince Kumar — AI Operations & n8n Workflow Automation Engineer in Delhi, India (Remote). Gemini, RAG & automated SaaS pipelines.',
    eyebrow: 'Target Role · AI Operations & Automation',
    h1: 'AI & n8n Workflow Automation Engineer (Delhi, India / Remote)',
    summary:
      'Hands-on AI Product & Automation Engineer designing production Gemini/OpenAI workflows, RAG retrieval systems, n8n multi-step pipelines, and automated FFmpeg video engines.',
    highlights: [
      'Architected Hubsnap Creator OS chaining Gemini structured JSON prompts, TTS audio, visual assembly & scheduling',
      'Built production AutoShort Studio & BRDL-AI multi-agent automation pipelines',
      'Engineered real-world cost guardrails, retry workflows & WhatsApp/CRM automation',
    ],
    stack: ['Python', 'TypeScript', 'Node.js', 'n8n', 'Gemini API', 'RAG', 'FFmpeg', 'Firebase'],
    relatedCaseSlugs: ['hubsnap', 'ai-team', 'snapshiksha'],
  },
  {
    slug: 'full-stack-nextjs-architect-india',
    titleTag: 'Full-Stack Next.js Architect India | Prince Kumar',
    metaDescription:
      'Full-Stack Next.js, React & TypeScript Systems Architect in Delhi, India. 28+ products shipped including Kridaz.com, EA Overseas & 40-module IMS.',
    eyebrow: 'Target Role · Full-Stack Systems Architecture',
    h1: 'Full-Stack Next.js & TypeScript Systems Architect',
    summary:
      'Founder & Head of Engineering with 28+ shipped web, mobile, and ERP platforms combining Next.js, TypeScript, Node.js, MongoDB/Postgres, Redis, Razorpay, and Capacitor Android.',
    highlights: [
      'Scaled Kridaz.com across 1,000+ commits, Capacitor Android v1.3.0, Redis resilience & GEO JSON-LD',
      'Shipped EA Overseas Global Education Portal from concept to v1 launch in 30 days',
      'Built self-owned 40+ module IMS Enterprise Suite across HRMS, CRM, Billing & BI',
    ],
    stack: ['Next.js', 'React.js', 'TypeScript', 'Node.js', 'MongoDB', 'PostgreSQL', 'Prisma', 'Capacitor'],
    relatedCaseSlugs: ['kridaz', 'eaoverseas', 'ims'],
  },
];
