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
    title: 'Prince Kumar | Full-Stack Systems Architect & AI Engineer',
    description:
      'Founder & Head of Engineering building AI automation pipelines, Next.js SaaS platforms & 40+ module ERPs. 28+ products shipped from Delhi, India.',
  },
  '/about': {
    title: 'About Prince Kumar | Engineering Leadership & Venture Experience',
    description:
      'Background of Prince Kumar: Head of Engineering at Saavik Solutions Inc., 28+ platforms built, 8+ builders led, and zero-to-one venture history.',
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
    title: 'Free AI Workflow ROI & 30-Day MVP Scope Estimator | Prince Kumar',
    description:
      'Calculate weekly hours saved via n8n/Gemini automation and generate a recommended 30-day v1 SaaS tech stack blueprint.',
  },
};
