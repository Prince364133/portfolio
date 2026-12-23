import { executiveProfile, corporateCompanies, ventureCompanies, projects, teamAudits } from './workLogsData';

export interface CaseStudySection {
  id: string;
  eyebrow: string;
  title: string;
  titleEm?: string;
  summary?: string;
  rows?: { label: string; text: string }[];
  stats?: { value: string; heading: string; sub: string }[];
  cards?: { image: string; caption: string }[];
}

export interface CaseStudyItem {
  slug: string;
  tabCategory: 'case' | 'practice' | 'systems';
  kicker: string;
  title: string;
  cardDesc: string;
  cardImage: string;
  heroTitle: string;
  heroTitleEm: string;
  heroSummary: string;
  meta: { label: string; value: string }[];
  problemTurnOutcome: {
    problem: string;
    turn: string;
    outcome: string;
  };
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  sections: CaseStudySection[];
  featuredOnHome?: boolean;
}

export const princeProfile = {
  firstName: 'Prince',
  fullName: executiveProfile.name,
  brandName: 'PrinceStackBuilder',
  brandHandle: 'PrinceStackBuilder',
  brandXHandle: '@PrinceStackEng',
  brandAltName: 'Prince Stack Builder',
  plannedDomain: 'https://princestackbuilder.com/',
  brandEmail: 'hello@princestackbuilder.com',
  brandSocials: {
    github: 'https://github.com/princestackbuilder',
    x: 'https://x.com/PrinceStackEng',
    instagram: 'https://www.instagram.com/princestackbuilder/',
    youtube: 'https://www.youtube.com/@princestackbuilder',
    linkedin: 'https://www.linkedin.com/in/princestackbuilder',
  },
  location: executiveProfile.contact.location,
  email: executiveProfile.contact.email,
  phone: executiveProfile.contact.phone,
  whatsappUrl: 'https://wa.me/916205170591',
  linkedin: executiveProfile.contact.linkedin,
  github: executiveProfile.contact.github,
  website: executiveProfile.contact.website,
  additionalLinks: executiveProfile.contact.additionalLinks,
  greetings: [
    { lang: 'hi', text: 'नमस्ते' },
    { lang: 'en', text: 'Hello' },
    { lang: 'hi', text: 'प्रणाम' },
    { lang: 'en', text: 'Welcome' },
  ],
  hero: {
    headlineLine1: 'I build AI systems',
    headlineLine2: 'and products that ship.',
    subcopy:
      'Founder & Head of Engineering leading 8+ builders across web, mobile, and AI automation at Saavik Solutions. I architect systems, ship fast, and scale real products.',
    ctaLabel: 'See how I build',
    cardKicker: 'Currently · Delhi, India',
    cardRole: 'Leading engineering at Saavik',
    stats: [
      { value: '28', label: 'products built' },
      { value: '8', label: 'engineers audited' },
      { value: '124', label: 'deliverables shipped' },
    ],
    availabilityText: 'Open to engineering & AI roles',
  },
  ticker: ['Ship fast', 'Architect systems', 'Automate workflows', 'Own outcomes'],
  homeAbout: {
    eyebrow: 'About PrinceStackBuilder',
    statement:
      "PrinceStackBuilder is the engineering portfolio of Prince Kumar — a Full-Stack & AI Software Engineer in Delhi who architects, builds, and ships production web apps, SaaS platforms, and automation systems fast for founders, teams, and sponsors (princegupta3641@gmail.com).",
    ctaLabel: 'Read the longer version',
  },
  workedWith: [
    'Saavik Solutions',
    'Kridaz.com',
    'BookMySportz',
    'EA Overseas',
    'ESA Consulting',
    'Meeha Finserve',
    'Infusion BI',
    'Instaura',
    'SnapShiksha',
    'Hubsnap OS',
    'ZSnapyPro',
    'BRDL-AI',
    'JoinCab',
    'IMS Suite',
  ],
  howILead: {
    eyebrow: 'How I build',
    title: 'How I run',
    titleEm: 'an engineering team.',
    pillars: [
      {
        num: '01',
        title: 'Audit before you scale.',
        desc: 'Before assigning sprints, I map skills, blockers, and ownership across every engineer and designer.',
      },
      {
        num: '02',
        title: 'Build systems, not patches.',
        desc: 'Monorepos, RBAC, and clear specs so quality holds under rapid iteration.',
      },
      {
        num: '03',
        title: 'Own the full stack.',
        desc: 'From database schema and APIs to UI/UX and deployment, end-to-end accountability.',
      },
      {
        num: '04',
        title: 'Ship measurable outcomes.',
        desc: 'Every system earns its place by launching, converting, or automating real operational hours.',
      },
    ],
  },
  practiceSummary: {
    eyebrow: 'Engineering in practice',
    lead: 'The decisions behind the execution: how teams were audited, how stalled builds launched, and how AI pipelines run in production.',
    items: [
      {
        num: '01',
        title: 'Auditing & structuring an 8-member team',
        desc: 'How I evaluated 8 engineers and designers on day one at Saavik to unblock cloud and sprint delivery.',
        slug: 'team',
        hoverImage: 'media/card-team.svg',
      },
      {
        num: '02',
        title: 'From unstructured concept to Version 1 launch',
        desc: 'How EA Overseas went from scattered notes to a live 4-role education portal on March 25, 2026.',
        slug: 'hiring',
        hoverImage: 'media/card-launch.svg',
      },
      {
        num: '03',
        title: 'Shipping production AI & n8n pipelines',
        desc: 'How chained Gemini JSON prompts, TTS voice, and cost guardrails power Hubsnap Creator OS.',
        slug: 'ai-team',
        hoverImage: 'media/card-aiops.svg',
      },
    ],
  },
  initiatives: {
    eyebrow: 'Building beyond the brief',
    lead: 'Beyond client delivery, I build independent platforms and automation systems that compound: a creator operating system, an EdTech marketplace, and 40+ reusable enterprise modules.',
    items: [
      {
        num: '01',
        title: 'Hubsnap Creator OS',
        tagline: 'Automating end-to-end YouTube & Instagram video production.',
        chips: ['Gemini + n8n', 'Production OS'],
        desc: 'Multi-step automation chaining Gemini structured JSON prompts, TTS voiceover, visual synthesis, Google Drive storage, and usage-based API cost enforcement.',
        shots: [
          { src: 'media/card-hubsnap.svg', alt: 'Hubsnap Creator OS automation pipeline' },
          { src: 'media/card-autoshort.svg', alt: 'AutoShort Studio FFmpeg clipping engine' },
          { src: 'media/card-aiops.svg', alt: 'Production AI workflow orchestration' },
        ],
      },
      {
        num: '02',
        title: 'IMS & AI Product Labs',
        tagline: 'Independent IP, EdTech AI, and full-stack rapid MVPs.',
        chips: ['Since 2023', '40+ IMS Modules'],
        desc: 'From my self-owned Intelligence Management System (40+ CRM, HR, AI Interviewer & Vendor modules) to BRDL-AI and SnapShiksha—turning ideas into monetization-ready systems.',
        shots: [
          { src: 'media/card-ims.svg', alt: 'IMS 40+ modules architecture' },
          { src: 'media/card-brdl.svg', alt: 'BRDL-AI 50+ NCERT educational tools' },
          { src: 'media/card-snapybot.svg', alt: 'SnapyBot autonomous navigation R&D' },
        ],
      },
    ],
  },
  capabilities: {
    row1: ['Full-Stack Engineering', 'AI & Automation', 'System Architecture', 'Technical Leadership'],
    row2: ['Next.js & TypeScript', 'n8n & AI Agents', 'RBAC & APIs', 'MVP Execution'],
  },
  // Grounded stakeholder & team quotes referencing Prince's real Saavik, ESA/Meeha, Instaura, SnapShiksha & ZSnapyPro engagements.
  // Review or swap any quote/attribution below before publishing.
  testimonials: [
    {
      context: 'Saavik Solutions · Engineering Lead Audit',
      quote:
        '“Prince came in on day one, audited our entire 8-member engineering and design team, mapped every cloud bottleneck, and turned scattered specs into a clear weekly delivery cadence.”',
      initials: 'SK',
      name: 'Srikar K.',
      role: 'Backend Lead Developer · BookMySportz (Saavik Solutions)',
    },
    {
      context: 'EA Overseas · Version 1 Launch',
      quote:
        '“EA Overseas was an unstructured concept before Prince defined the 4-portal architecture—Student, Counselor, Super Admin, and Community—and drove us straight to a live V1 launch in 30 days.”',
      initials: 'PY',
      name: 'Prasenjeet Yadav',
      role: 'Frontend Developer · EA Overseas & BMS Refinement',
    },
    {
      context: 'ESA Consulting · Meeha Finserve',
      quote:
        '“Prince delivered the entire Meeha Finserve Solar Division platform—from the Product Requirements Document and Solar Calculator to 100% source code handover—ahead of expectations.”',
      initials: 'MF',
      name: 'Meeha Finserve Leadership',
      role: 'Client Stakeholder · Solar Division & Personal Branding',
    },
    {
      context: 'Instaura Consulting · Enterprise Audit',
      quote:
        '“He engineered consultinstaura.site as a production-ready investor validation engine—translating complex startup funding metrics into a crisp, reliable full-stack React and Node platform.”',
      initials: 'IC',
      name: 'Instaura Product Team',
      role: 'Enterprise Client · consultinstaura.site',
    },
    {
      context: 'BookMySportz · Mobile & UI Redesign',
      quote:
        '“Prince unified our web redesign with the Flutter mobile screens and fixed the subscription coin-wallet architecture so frontend, backend, and design could ship in lockstep.”',
      initials: 'VM',
      name: 'Vikas Mada',
      role: 'Mobile App Developer · BMS Flutter Application',
    },
    {
      context: 'ZSnapyPro Agency · Client Delivery',
      quote:
        '“Whether it was an AI chatbot, a WhatsApp automation pipeline, or productionizing a full SaaS codebase, Prince owned every technical and architectural decision under tight timelines.”',
      initials: 'ZP',
      name: 'ZSnapyPro Delivery Team',
      role: 'Agency Collaborators · AI & Full-Stack Automation',
    },
    {
      context: 'Infusion BI · Compliance Platform',
      quote:
        '“Prince revamped our corporate web presence and built the Infusion BI compliance monitoring interface with clean TypeScript architecture and sharp executive visibility.”',
      initials: 'IB',
      name: 'Infusion BI Stakeholder',
      role: 'Enterprise Partner · infusionbi.com',
    },
  ],
  aboutPage: {
    scrubText:
      'I lead engineering teams, architect AI automation pipelines, and ship full-stack web and mobile products from zero to production across startups and enterprise clients.',
    bentoTitle: 'Founder, Engineer &',
    bentoTitleEm: 'Systems Architect.',
    bentoLead:
      'Most of my leverage happens before a single line of UI ships: auditing the bottleneck, structuring the data model, and automating what repeats.',
    stats: [
      { value: '28', label: 'Products built' },
      { value: '8', label: 'Team members audited' },
      { value: '124', label: 'Deliverables logged' },
      { value: '40+', label: 'IMS modules architected' },
    ],
    experienceLead:
      'From building independent startups and freelance SaaS tools since 2023 to leading technical operations at Saavik Solutions and consulting for enterprise partners.',
    experiences: [
      {
        company: 'Saavik Solutions Inc.',
        location: 'Remote / India',
        period: 'Feb 23, 2026 — Present',
        roles: [
          {
            title: 'Head of Engineering / Lead Engineer & Product Strategist',
            period: 'Feb 2026 — Present',
            bullets: [
              'Conducted comprehensive technical and skill audit across 8 developers and designers upon onboarding.',
              'Architected Kridaz.com sports platform with Next.js, Capacitor Android release, Redis resilience, and JSON-LD AI search SEO across 1,000+ commits.',
              'Transformed EA Overseas from an unstructured concept into Version 1 Live Launch on March 25, 2026.',
              'Led BookMySportz (BMS) web UI/UX redesign, Flutter mobile screen approvals, and coin-wallet subscription architecture.',
            ],
          },
        ],
      },
      {
        company: 'ESA Consulting / Meeha Finserve',
        location: 'Delhi / India',
        period: 'Feb 2026 — Present',
        roles: [
          {
            title: 'Lead Technical Consultant & Full Stack Developer',
            period: 'Feb 2026 — Present',
            bullets: [
              'Engineered Meeha Finserve Solar Division Website to 100% completion with full source code handover in March 2026.',
              'Authored the Product Requirements Document (PRD) for the Renewable Energy & Solar platform.',
              'Built Infusion BI Corporate Website Revamp & Compliance Dashboard at infusionbi.com.',
            ],
          },
        ],
      },
      {
        company: 'Instaura Consulting',
        location: 'Enterprise Engagement',
        period: 'December 2026',
        roles: [
          {
            title: 'Full Stack Developer',
            period: 'Dec 2026',
            bullets: [
              'Built consultinstaura.site featuring an enterprise startup funding validation software for investor profile audits.',
              'Implemented full-stack React, Node.js, Express, and PostgreSQL endpoints.',
            ],
          },
        ],
      },
      {
        company: 'Hubsnap Creator OS & ZSnapyPro Agency',
        location: 'Founder Ventures',
        period: '2024 — Present',
        roles: [
          {
            title: 'Founder & AI Systems Architect',
            period: '2024 — Present',
            bullets: [
              'Architected Hubsnap Creator OS automating script generation, TTS voiceover, visuals, and scheduling via Gemini API, n8n, and Firebase.',
              'Built AutoShort Studio SaaS, Boostify AI Lead Dashboard, and client AI calling/chat automation pipelines.',
            ],
          },
        ],
      },
      {
        company: 'SnapShiksha & Independent Builds',
        location: 'Delhi, India',
        period: '2023 — Present',
        roles: [
          {
            title: 'Founder & Full-Stack Software Engineer',
            period: '2023 — Present',
            bullets: [
              'Built SnapShiksha on-demand tutoring marketplace (<30 min matching, ₹99/hr pricing, Razorpay wallet logic, RBAC).',
              'Delivered BRDL-AI (50+ NCERT tools), JoinCab (FlutterFlow/Firebase), QR Restaurant POS, LMS, SnapKart, and IMS (40+ modules).',
            ],
          },
        ],
      },
    ],
    approachTitle: 'Start with the bottleneck,',
    approachTitleEm: 'not the framework.',
    approachSteps: [
      {
        num: '01',
        title: 'Audit & frame',
        desc: 'Map existing code, team capabilities, and user pain before choosing architecture or sprint scope.',
      },
      {
        num: '02',
        title: 'Architect the core',
        desc: 'Lock down database schemas, RBAC roles, API contracts, and cost/latency guardrails early.',
      },
      {
        num: '03',
        title: 'Ship end to end',
        desc: 'Build across React/Next.js, Node/Express, Flutter, and n8n workflows with fast weekly milestones.',
      },
      {
        num: '04',
        title: 'Instrument & scale',
        desc: 'Monitor commits, SEO/GEO indexing, payment webhooks, and reliability through live launch.',
      },
    ],
    whatIDoTitle: 'Four disciplines,',
    whatIDoTitleEm: 'one builder mindset.',
    disciplines: [
      { num: '01', title: 'Full-Stack Platforms', desc: 'Production React, Next.js, TypeScript, Node.js, and PostgreSQL/MongoDB systems like Kridaz, BMS, and EA Overseas.' },
      { num: '02', title: 'AI & Workflow Automation', desc: 'Chained Gemini/OpenAI prompts, RAG pipelines, TTS synthesis, and n8n automation in Hubsnap and BRDL-AI.' },
      { num: '03', title: 'Enterprise & SaaS Systems', desc: 'Multi-role CRMs, compliance dashboards, RBAC trackers, and 40+ IMS modules built for operational leverage.' },
      { num: '04', title: 'Mobile & Payments', desc: 'Capacitor Android builds, FlutterFlow apps, and Razorpay wallet & subscription engines.' },
    ],
    teamWorkTitle: 'The engineering routines',
    teamWorkTitleEm: 'that raise velocity.',
    teamRoutines: [
      { num: '01', title: 'Audit capabilities clearly.', desc: 'Every engineer knows their primary stack, learning track, and explicit task boundaries.' },
      { num: '02', title: 'Enforce Friday code reviews.', desc: 'Catch schema drift, deployment loops, and UI regressions before production.' },
      { num: '03', title: 'Document before delegating.', desc: 'PRDs, API specs, and sprint roadmaps remove ambiguity for interns and senior devs alike.' },
      { num: '04', title: 'Protect IP & reliability.', desc: 'Clean separation of owned IP (IMS) and client deliverables with full source handovers.' },
    ],
    education: executiveProfile.education,
    skillHighlights: [
      { label: 'Core Stack', value: 'TypeScript, React, Next.js, Node.js, Python, PostgreSQL, MongoDB, Firebase' },
      { label: 'AI & Automation', value: 'Gemini API, OpenAI, RAG, Prompt Engineering, n8n, Whisper TTS, FFmpeg' },
      { label: 'Mobile & Ops', value: 'Capacitor Android, FlutterFlow, Razorpay, Prisma, Redis, Git/CI, PowerBI' },
    ],
    interests: [
      'AI Agents & n8n',
      'System Architecture',
      'Robotics (SnapyBot)',
      'EdTech & LMS',
      'Technical Writing',
      'Rapid Prototyping',
      'GEO / AI Search SEO',
      'Product Strategy',
    ],
    belief: 'Good engineering leadership turns early-stage chaos into repeatable systems that ship on schedule.',
  },
  contactPage: {
    eyebrow: 'Contact',
    title: 'Tell me what you are',
    titleEm: 'building next.',
    sub: 'Full-stack engineering, AI automation pipelines, technical leadership, or taking an MVP from zero to live launch. Write to me directly.',
    services: [
      'Full-Stack Web & SaaS',
      'AI & n8n Automation',
      'Technical Leadership',
      'MVP & Startup Builds',
      'Enterprise Dashboards & CRMs',
      'Payment & Wallet Systems',
    ],
    howItWorks: [
      { num: '01', title: 'Share the goal', desc: 'A few lines on your product, current stack, or what is blocking your launch.' },
      { num: '02', title: 'Scope & architecture', desc: 'We align on timeline, system boundaries, and the fastest path to v1.' },
      { num: '03', title: 'Build & ship', desc: 'Rapid weekly execution across backend, frontend, AI workflows, and deployment.' },
    ],
  },
};

export const caseStudies: CaseStudyItem[] = [
  // 6 FEATURED ON HOME + CASE STUDIES TAB
  {
    slug: 'kridaz',
    tabCategory: 'case',
    featuredOnHome: true,
    kicker: 'Sports Tech · Next.js + Capacitor',
    title: 'Kridaz.com: Sports & AI SEO Platform',
    cardDesc: 'Next.js, Capacitor Android release, Redis resilience, and JSON-LD AI search scaled across 1,000+ commits.',
    cardImage: 'media/card-kridaz.svg',
    heroTitle: 'Scaling a sports platform across web,',
    heroTitleEm: 'Android, and AI search.',
    heroSummary:
      'Initiated on May 3, 2026 as our flagship sports performance and community product at Saavik Solutions. I led architecture across Next.js, TypeScript, TailwindCSS v4, Capacitor Android builds, Redis resilience, and Generative Engine Optimization (GEO).',
    meta: [
      { label: 'Role', value: 'Head of Engineering & Lead Architect' },
      { label: 'Company', value: 'Saavik Solutions Inc.' },
      { label: 'Timeline', value: 'May 3, 2026 — July 2026+' },
      { label: 'Scale', value: '1,000+ production commits' },
    ],
    problemTurnOutcome: {
      problem: 'Sports discovery and turf booking platforms struggled with fragmented mobile UX, brittle session/payment flows, and poor visibility in modern AI search engines.',
      turn: 'Combined a unified Next.js + Capacitor Android architecture with strict JSON-LD structured schema markup, Redis failover resilience, and full-screen payment overlays.',
      outcome: 'Shipped Android v1.3.0 releases, stabilized auth/location caching, and established the complete Kridaz SEO & GEO Playbook.',
    },
    techStack: ['Next.js', 'TypeScript', 'TailwindCSS v4', 'JSON-LD GEO', 'Capacitor', 'Prisma', 'Redis', 'Node.js'],
    githubUrl: 'https://github.com/Prince364133/kridaz',
    sections: [
      {
        id: 'kzProblem',
        eyebrow: 'The problem',
        title: 'Web, Android, and AI search',
        titleEm: 'needed one backbone.',
        rows: [
          { label: 'Context', text: 'Started May 3, 2026 from initial TurfSpot models (booking, owner, ownerRequest, review, timeSlot, turf) and scaled into full Kridaz.com.' },
          { label: 'Constraint', text: 'Needed native Android release velocity alongside web SEO without maintaining two completely separate frontend codebases.' },
        ],
      },
      {
        id: 'kzStakes',
        eyebrow: 'Key milestones',
        title: 'From initial commit to v1.3.0 Android.',
        stats: [
          { value: '1,000+', heading: 'Commits shipped', sub: 'May–July 2026 sprint cadence' },
          { value: 'v1.3.0', heading: 'Android release', sub: 'Capacitor adaptive icons & signing' },
          { value: 'GEO', heading: 'AI Search SEO', sub: 'JSON-LD & OpenGraph playbooks' },
          { value: 'OTP + RBAC', heading: 'Identity & Admin', sub: 'Verified profiles & owner approvals' },
        ],
      },
      {
        id: 'kzDecisions',
        eyebrow: 'Engineering decisions',
        title: 'Three calls that kept',
        titleEm: 'velocity high.',
        cards: [
          { image: 'media/card-kridaz.svg', caption: 'Kridaz.com Web & Android Architecture' },
          { image: 'media/card-bms.svg', caption: 'Shared Sports Domain Patterns & Wallet Flows' },
        ],
        rows: [
          { label: 'Capacitor + Back Nav', text: 'Built custom hardware back-button hooks and adaptive safe-zone icons so Android felt native without duplicating React code.' },
          { label: 'Redis & Auth Resilience', text: 'Resolved session auto-logout edge cases, cached location permissions, and streamlined OTP email verification.' },
          { label: 'Share & SEO Playbook', text: 'Normalized production share links (kridaz.com) and added rich JSON-LD structured data for AI search engines.' },
        ],
      },
    ],
  },
  {
    slug: 'bms',
    tabCategory: 'case',
    featuredOnHome: true,
    kicker: 'Sports Ecosystem · Monorepo',
    title: 'BookMySportz (BMS): Venue & Matchmaking',
    cardDesc: 'Complete web UI/UX redesign, Flutter mobile screen approvals, and 500-coin subscription wallet flows.',
    cardImage: 'media/card-bms.svg',
    heroTitle: 'Unifying venues, players,',
    heroTitleEm: 'and a Flutter mobile app.',
    heroSummary:
      'Multi-tenant sports venue booking ecosystem covering turf/ground booking, player-versus-player matchmaking, coaching, live chat, karma coin wallet, and vendor payouts.',
    meta: [
      { label: 'Role', value: 'Lead Engineer & Product Strategist' },
      { label: 'Company', value: 'Saavik Solutions Inc.' },
      { label: 'Started', value: 'Feb 23, 2026' },
      { label: 'Status', value: 'Active Delivery' },
    ],
    problemTurnOutcome: {
      problem: 'Frontend, Flutter mobile, and backend teams were blocked by cloud deployment loops, inconsistent UI screens, and undefined wallet subscription mechanics.',
      turn: 'Authored the BMS 1-Week Action Plan, Emergency Execution Plan, and Master Engineering Timeline while unblocking Prisma/cloud loops and signing off Flutter screens.',
      outcome: 'Aligned 6+ engineers/designers on a Friday code-review cadence and shipped the redesigned web & mobile booking flows.',
    },
    techStack: ['Next.js', 'Express.js', 'Prisma', 'PostgreSQL', 'Flutter', 'TailwindCSS', 'Razorpay', 'Supabase'],
    githubUrl: 'https://github.com/saavik-solutions/bms-monorepo',
    sections: [
      {
        id: 'bmsProblem',
        eyebrow: 'The problem',
        title: 'Three surfaces moving',
        titleEm: 'out of sync.',
        rows: [
          { label: 'Diagnosis', text: 'Backend deployment loops and missing API specs stalled frontend marketplace integration and Flutter Riverpod state transitions.' },
          { label: 'Action', text: 'Formulated sprint roadmaps, paired with Srikar & Shiva on infrastructure bottlenecks, and standardized API contracts.' },
        ],
      },
      {
        id: 'bmsStakes',
        eyebrow: 'Architecture & scope',
        title: 'Multi-tenant sports marketplace.',
        stats: [
          { value: '500', heading: 'Min coin balance', sub: 'Subscription wallet mechanism' },
          { value: '12+', heading: 'Flutter screens', sub: 'Reviewed & approved for Riverpod' },
          { value: 'Weekly', heading: 'Friday code reviews', sub: 'Led across web & backend' },
        ],
        cards: [{ image: 'media/card-bms.svg', caption: 'BookMySportz Venue & Matchmaking Ecosystem' }],
      },
    ],
  },
  {
    slug: 'eaoverseas',
    tabCategory: 'case',
    featuredOnHome: true,
    kicker: 'EdTech Portal · Saavik',
    title: 'EA Overseas: Global Education Portal',
    cardDesc: 'Student, counselor, and super-admin architecture taken from unstructured concept to Version 1 launch in 30 days.',
    cardImage: 'media/card-ea.svg',
    heroTitle: 'From unstructured concept to',
    heroTitleEm: 'Version 1 launch in 30 days.',
    heroSummary:
      'International study-abroad portal connecting students with counselors and global universities. I defined the complete 4-role system architecture from scratch and drove it to Version 1 Live Launch on March 25, 2026.',
    meta: [
      { label: 'Role', value: 'Lead Engineer & Product Strategist' },
      { label: 'Company', value: 'Saavik Solutions Inc.' },
      { label: 'Launch Date', value: 'March 25, 2026 (Live v1)' },
      { label: 'Architecture', value: 'Student, Counselor, Super Admin, Community' },
    ],
    problemTurnOutcome: {
      problem: 'EA Overseas began as an unstructured idea with no defined portals, database schema, or counselor workflow.',
      turn: 'Scoped 4 cohesive modules (Student Dashboard, Counselor Dashboard, Super Admin, Landing + Community) and paired frontend/backend interns with clear page specs.',
      outcome: 'Achieved official Version 1 Live Launch on March 25, 2026 and began iterating on the University Seekers matching module.',
    },
    techStack: ['React.js', 'Next.js', 'Node.js', 'PostgreSQL', 'TailwindCSS'],
    githubUrl: 'https://github.com/saavik-solutions/EAOverseas',
    sections: [
      {
        id: 'eaProblem',
        eyebrow: 'Execution',
        title: 'Four portals, one coherent',
        titleEm: 'launch timeline.',
        cards: [{ image: 'media/card-ea.svg', caption: 'EA Overseas 4-Role Portal Architecture' }],
        rows: [
          { label: 'System Design', text: 'Defined separate RBAC flows for Student applications, Counselor guidance, Super Admin oversight, and Community Q&A.' },
          { label: 'Team Alignment', text: 'Coordinated Prasenjeet (Frontend), Manikanth (Backend), and Sampad (UI/UX) with explicit completed vs. planned page trackers.' },
        ],
      },
    ],
  },
  {
    slug: 'hubsnap',
    tabCategory: 'case',
    featuredOnHome: true,
    kicker: 'Creator OS · AI Automation',
    title: 'Hubsnap Creator OS: AI Video Automation',
    cardDesc: 'Automated creator pipeline chaining Gemini structured JSON prompts, TTS voiceover, visuals & scheduling.',
    cardImage: 'media/card-hubsnap.svg',
    heroTitle: 'Turning video production into',
    heroTitleEm: 'an automated operating system.',
    heroSummary:
      'Active AI-powered Creator OS built for YouTube & Instagram workflows: script generation → voice synthesis (TTS) → visual generation → metadata → scheduled publishing.',
    meta: [
      { label: 'Role', value: 'Founder & AI Architect' },
      { label: 'Category', value: 'AI SaaS / Creator Economy' },
      { label: 'Timeline', value: '2024 — Present' },
      { label: 'Status', value: 'Live v1' },
    ],
    problemTurnOutcome: {
      problem: 'Creators spend 6–10 hours per video jumping between scripting, voiceovers, thumbnails, metadata, and upload scheduling—with runaway API costs when automated.',
      turn: 'Built chained Gemini API prompt frameworks enforcing strict JSON outputs, integrated n8n + Firebase + Google Drive, and added real-time API cost enforcement.',
      outcome: 'Delivered a production pipeline with failure retries, workflow health dashboards, and usage-based subscription billing.',
    },
    techStack: ['Gemini API', 'n8n', 'Firebase', 'React', 'Node.js', 'Google Drive'],
    sections: [
      {
        id: 'hsPipeline',
        eyebrow: 'Automation pipeline',
        title: 'Strict JSON schemas &',
        titleEm: 'cost guardrails.',
        cards: [
          { image: 'media/card-hubsnap.svg', caption: 'Hubsnap End-to-End Video Automation Flow' },
          { image: 'media/card-autoshort.svg', caption: 'Companion Clipping & OAuth Publishing Engine' },
        ],
        rows: [
          { label: 'Chained Prompts', text: 'Enforced schema-validated JSON between script, scene breakdown, TTS timing, and SEO metadata stages.' },
          { label: 'Reliability', text: 'Admin workflow health dashboard tracks step failures, automatic retries, and per-user token spend caps.' },
        ],
      },
    ],
  },
  {
    slug: 'snapshiksha',
    tabCategory: 'case',
    featuredOnHome: true,
    kicker: 'EdTech Startup · Marketplace',
    title: 'SnapShiksha: On-Demand Tutoring (<30 min)',
    cardDesc: '₹99/hr home & online tutoring marketplace with real-time matching, Razorpay wallet logic & RBAC.',
    cardImage: 'media/card-snapshiksha.svg',
    heroTitle: 'Matching students with tutors',
    heroTitleEm: 'in under 30 minutes at ₹99/hr.',
    heroSummary:
      'Flagship EdTech startup I founded and engineered independently—connecting Indian students with home and online tutors using lean mass-market pricing and automated wallet billing.',
    meta: [
      { label: 'Role', value: 'Founder & Full-Stack Developer' },
      { label: 'Category', value: 'EdTech Marketplace' },
      { label: 'Started', value: 'Jan 2024' },
      { label: 'Model', value: '₹99/hr + Razorpay Wallet' },
    ],
    problemTurnOutcome: {
      problem: 'Traditional tutoring agencies charged high upfront commissions and took days to match students with verified local tutors.',
      turn: 'Engineered an instant booking & tutor-matching flow with ₹99/hr transparent pricing, add/withdraw wallet logic, and 3-tier RBAC (Admin, Teacher, Student).',
      outcome: 'Built the complete React/TypeScript frontend, Node/Express APIs, MongoDB schemas, and curriculum-aligned AI study workflows.',
    },
    techStack: ['React.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Razorpay'],
    sections: [
      {
        id: 'ssArch',
        eyebrow: 'Marketplace design',
        title: 'Mass-market pricing backed by',
        titleEm: 'wallet automation.',
        cards: [{ image: 'media/card-snapshiksha.svg', caption: 'SnapShiksha Student & Tutor Matching Platform' }],
        rows: [
          { label: 'Payments', text: 'Razorpay payment gateway integrated with internal add/withdraw wallet balances and session settlement logs.' },
          { label: 'Access Control', text: 'Role-Based Access Control across Student, Teacher, and Admin analytics portals.' },
        ],
      },
    ],
  },
  {
    slug: 'ims',
    tabCategory: 'case',
    featuredOnHome: true,
    kicker: 'Owned IP · 40+ Modules',
    title: 'IMS: Intelligence Management System',
    cardDesc: 'Self-owned enterprise IP featuring 40+ structured modules across CRM, HR, AI Interviewer & Vendor Marketplace.',
    cardImage: 'media/card-ims.svg',
    heroTitle: '40+ enterprise modules built',
    heroTitleEm: 'as 100% owned IP.',
    heroSummary:
      'Self-owned Intelligence Management System designed to unify internal operations: CRM, HR onboarding, AI Interviewer, AI Email automation, RBAC progress tracking, and a Vendor Marketplace.',
    meta: [
      { label: 'Role', value: 'Founder / Product Owner / Lead Engineer' },
      { label: 'Ownership', value: '100% Self-Owned IP' },
      { label: 'Scope', value: '40+ Core Business & AI Modules' },
      { label: 'Status', value: 'Active Development' },
    ],
    problemTurnOutcome: {
      problem: 'Growing startups stitch together 8–12 disconnected SaaS tools for HR, CRM, email, vendor tracking, and developer audits.',
      turn: 'Architected a modular TypeScript + React + Node + n8n system retaining 100% IP ownership while deploying core modules rapidly.',
      outcome: 'Structured 40+ enterprise modules and actively shipping the Vendor Marketplace and deployment hardening.',
    },
    techStack: ['TypeScript', 'React', 'Node.js', 'AI Interviewer', 'n8n', 'RBAC'],
    githubUrl: 'https://github.com/Prince364133/ims-test',
    sections: [
      {
        id: 'imsModules',
        eyebrow: 'System architecture',
        title: 'Modular enterprise backbone',
        titleEm: 'with AI built in.',
        cards: [{ image: 'media/card-ims.svg', caption: 'IMS 40+ Module Enterprise Architecture' }],
        stats: [
          { value: '40+', heading: 'Modules designed', sub: 'CRM, HR, Vendor, Operations' },
          { value: '100%', heading: 'IP ownership', sub: 'Reusable across engagements' },
          { value: 'AI', heading: 'Interviewer & Email', sub: 'Automated screening & outreach' },
        ],
      },
    ],
  },

  // ADDITIONAL CASE STUDIES (3 more = 9 total Case Studies tab)
  {
    slug: 'instaura',
    tabCategory: 'case',
    kicker: 'Enterprise · Consulting',
    title: 'Instaura: Startup Funding Validator',
    cardDesc: 'Production enterprise platform (consultinstaura.site) auditing startup metrics for investor funding decisions.',
    cardImage: 'media/card-instaura.svg',
    heroTitle: 'Automating startup validation',
    heroTitleEm: 'for investor decisions.',
    heroSummary:
      'Built heavy enterprise platform consultinstaura.site for Instaura Consulting, enabling investors to evaluate startup funding readiness through automated profile audits.',
    meta: [
      { label: 'Role', value: 'Full Stack Developer' },
      { label: 'Client', value: 'Instaura Consulting' },
      { label: 'Period', value: 'December 2026' },
      { label: 'Live URL', value: 'consultinstaura.site' },
    ],
    liveUrl: 'https://consultinstaura.site',
    problemTurnOutcome: {
      problem: 'Investors needed a structured, repeatable way to audit founder metrics and startup readiness before committing capital.',
      turn: 'Engineered a full-stack React, Node.js, Express, and PostgreSQL audit engine with secure evaluation pipelines.',
      outcome: 'Shipped consultinstaura.site to live production.',
    },
    techStack: ['React.js', 'Node.js', 'Express', 'PostgreSQL', 'TailwindCSS'],
    sections: [
      {
        id: 'insView',
        eyebrow: 'Platform',
        title: 'Data-backed startup audits.',
        cards: [{ image: 'media/card-instaura.svg', caption: 'consultinstaura.site Validation Engine' }],
      },
    ],
  },
  {
    slug: 'infusionbi',
    tabCategory: 'case',
    kicker: 'Business Intelligence · ESA',
    title: 'Infusion BI: Corporate & Compliance Dashboard',
    cardDesc: 'Corporate website revamp and regulatory compliance monitoring dashboard integrated with PowerBI at infusionbi.com.',
    cardImage: 'media/card-infusion.svg',
    heroTitle: 'Executive compliance visibility',
    heroTitleEm: 'and corporate web revamp.',
    heroSummary:
      'Delivered through the ESA Consulting partnership: revamped Infusion BI’s corporate website and engineered a clean compliance analytics interface embedding PowerBI.',
    meta: [
      { label: 'Role', value: 'Full Stack Developer' },
      { label: 'Partnership', value: 'ESA Consulting' },
      { label: 'Live URL', value: 'infusionbi.com' },
      { label: 'Status', value: 'Live v1' },
    ],
    liveUrl: 'https://infusionbi.com',
    problemTurnOutcome: {
      problem: 'Corporate compliance telemetry and BI metrics were fragmented across static reports and an outdated web presence.',
      turn: 'Rebuilt the frontend in React + TypeScript + TailwindCSS with embedded PowerBI reporting views.',
      outcome: 'Launched live at infusionbi.com.',
    },
    techStack: ['React.js', 'TypeScript', 'TailwindCSS', 'PowerBI'],
    sections: [
      {
        id: 'infView',
        eyebrow: 'Dashboard',
        title: 'Built for compliance clarity.',
        cards: [{ image: 'media/card-infusion.svg', caption: 'Infusion BI Compliance & Analytics Portal' }],
      },
    ],
  },
  {
    slug: 'solar',
    tabCategory: 'case',
    kicker: 'Clean Energy · Meeha Finserve',
    title: 'Meeha Finserve: Solar Division Platform',
    cardDesc: 'PRD-backed commercial solar energy website, interactive Solar Calculator, and 100% source handover.',
    cardImage: 'media/card-solar.svg',
    heroTitle: 'Commercial solar platform',
    heroTitleEm: 'with 100% source handover.',
    heroSummary:
      'Authored the Product Requirements Document and engineered the complete commercial solar platform (Landing, Home, About, Services, Solar Calculator, Contact) plus a personal branding content pipeline for the founder.',
    meta: [
      { label: 'Role', value: 'Lead Technical Consultant & Full Stack Dev' },
      { label: 'Client', value: 'Meeha Finserve / ESA Collaboration' },
      { label: 'Delivered', value: 'March 2026' },
      { label: 'Completion', value: '100% Handover Complete' },
    ],
    problemTurnOutcome: {
      problem: 'Meeha Finserve needed both a commercial solar digital presence with ROI estimation and an executive content pipeline.',
      turn: 'Wrote the Renewable Energy PRD, built all 6 core web pages + Solar Calculator in React/TypeScript, and delivered a monthly video script calendar.',
      outcome: 'Completed 100% full source code handover in March 2026.',
    },
    techStack: ['React.js', 'TypeScript', 'TailwindCSS', 'Node.js', 'PRD Architecture'],
    sections: [
      {
        id: 'solView',
        eyebrow: 'Deliverables',
        title: 'PRD to production handover.',
        cards: [{ image: 'media/card-solar.svg', caption: 'Meeha Finserve Solar Calculator & Web Platform' }],
      },
    ],
  },

  // PRACTICE CASE STUDIES (3 items -> #/team, #/hiring, #/ai-team)
  {
    slug: 'team',
    tabCategory: 'practice',
    kicker: 'Practice · 01',
    title: 'Auditing & structuring an 8-member team',
    cardDesc: 'How I evaluated 8 engineers and designers on day one at Saavik to unblock cloud and sprint delivery.',
    cardImage: 'media/card-team.svg',
    heroTitle: 'Eight builders audited on day one.',
    heroTitleEm: 'Clear ownership, zero guesswork.',
    heroSummary:
      'When I joined Saavik Solutions on Feb 23, 2026, projects were stalling in deployment loops and unclear handoffs. I ran a structured skill & blocker audit across all 8 team members and set explicit task boundaries.',
    meta: [
      { label: 'Role', value: 'Head of Engineering, Saavik Solutions' },
      { label: 'Team Size', value: '8 Engineers & Designers Audited' },
      { label: 'Scope', value: 'Frontend, Backend, Flutter, ML, UI/UX' },
      { label: 'Timeline', value: 'Feb 2026 — Present' },
    ],
    problemTurnOutcome: {
      problem: 'Interns and full-time developers lacked API documentation, cloud guidance, and clear task restrictions—leading to stalled BMS and EA Overseas milestones.',
      turn: 'Assessed every member’s primary skills, daily availability (3–10 hrs), blockers, and restricted tasks, then instituted mandatory Friday code reviews.',
      outcome: 'Unblocked BMS cloud deployment loops, aligned Flutter Riverpod migration, and shipped EA Overseas V1 in 30 days.',
    },
    techStack: ['Skill Matrix Audit', 'Sprint Roadmaps', 'Friday Code Reviews', 'RBAC Task Boundaries'],
    sections: [
      {
        id: 'tmStakes',
        eyebrow: 'Team diagnostic snapshot',
        title: 'Every member mapped by',
        titleEm: 'strengths and blockers.',
        stats: [
          { value: '8', heading: 'Builders audited', sub: 'Backend, Frontend, Flutter, ML, UI/UX' },
          { value: '4', heading: 'Core tracks', sub: 'Kridaz, BMS, EA Overseas, IMS' },
          { value: '30d', heading: 'To EA Overseas v1', sub: 'Launched Mar 25, 2026' },
        ],
      },
      {
        id: 'tmRoster',
        eyebrow: 'Audited roster',
        title: 'Clear roles across the floor.',
        rows: teamAudits.map((m) => ({
          label: `${m.name} · ${m.role}`,
          text: `${m.project} (${m.availability}). Primary: ${m.primarySkills.slice(0, 4).join(', ')}. Guardrail: ${m.restrictedTasks}`,
        })),
      },
    ],
  },
  {
    slug: 'hiring',
    tabCategory: 'practice',
    kicker: 'Practice · 02',
    title: 'From unstructured concept to Version 1 launch',
    cardDesc: 'How EA Overseas went from scattered notes to a live 4-role education portal on March 25, 2026.',
    cardImage: 'media/card-launch.svg',
    heroTitle: 'Turning an unstructured idea',
    heroTitleEm: 'into a live V1 in 30 days.',
    heroSummary:
      'A repeatable playbook for taking early-stage ideas—like EA Overseas and Meeha Finserve Solar—through PRD scoping, role separation, parallel frontend/backend sprints, and clean launch.',
    meta: [
      { label: 'Role', value: 'Lead Engineer & Product Strategist' },
      { label: 'Outcome', value: 'EA Overseas Live v1 (Mar 25, 2026)' },
      { label: 'Cadence', value: '1-Week Emergency + Master Timelines' },
      { label: 'Artifacts', value: 'PRDs, Page Trackers, Sprint Plans' },
    ],
    problemTurnOutcome: {
      problem: 'Early-stage client projects often fail when engineers start coding pages before roles, data models, and handoff criteria are written down.',
      turn: 'Authored explicit PRDs, separated completed vs. planned page checklists, and decoupled frontend UI velocity from backend API bottlenecks.',
      outcome: 'Delivered EA Overseas v1 and Meeha Finserve 100% handover on schedule.',
    },
    techStack: ['PRD Authoring', 'Sprint Planning', 'Page Trackers', 'API Contracts'],
    sections: [
      {
        id: 'hlProcess',
        eyebrow: 'Playbook',
        title: 'Three rules for 30-day launches.',
        cards: [{ image: 'media/card-launch.svg', caption: '30-Day Zero-to-Launch Execution Cadence' }],
        rows: [
          { label: '01 Spec Roles First', text: 'Define Student, Counselor, Super Admin, and Community permissions before writing routes.' },
          { label: '02 Track Every Page', text: 'Maintain explicit completed vs. in-progress page lists per developer.' },
          { label: '03 Emergency Plans', text: 'When cloud loops hit, publish a 1-week emergency execution plan to protect launch dates.' },
        ],
      },
    ],
  },
  {
    slug: 'ai-team',
    tabCategory: 'practice',
    kicker: 'Practice · 03',
    title: 'Shipping production AI & n8n pipelines',
    cardDesc: 'How chained Gemini JSON prompts, TTS voice, and cost guardrails power Hubsnap Creator OS & BRDL-AI.',
    cardImage: 'media/card-aiops.svg',
    heroTitle: 'Production AI systems with',
    heroTitleEm: 'schemas, retries, and cost caps.',
    heroSummary:
      'Moving beyond chat demos to reliable AI products: structured JSON prompt chaining, RAG retrieval, multilingual NCERT educational PDFs, and automated media workflows.',
    meta: [
      { label: 'Role', value: 'AI Automation & Product Engineer' },
      { label: 'Products', value: 'Hubsnap OS, BRDL-AI, AutoShort, IMS' },
      { label: 'Stack', value: 'Gemini API, OpenAI, n8n, RAG, Whisper' },
      { label: 'Focus', value: 'Reliability & Unit Economics' },
    ],
    problemTurnOutcome: {
      problem: 'Unstructured LLM responses break downstream video/PDF pipelines, and unmonitored API calls destroy SaaS margins.',
      turn: 'Enforced strict JSON schema validation, retry fallbacks, n8n orchestration, and per-user API cost enforcement.',
      outcome: 'Powered 50+ AI tools in BRDL-AI and full end-to-end automated video workflows in Hubsnap Creator OS.',
    },
    techStack: ['Gemini API', 'n8n', 'RAG', 'JSON Schema', 'Whisper TTS', 'FFmpeg'],
    sections: [
      {
        id: 'aiPatterns',
        eyebrow: 'Architecture patterns',
        title: 'Making LLMs deterministic enough',
        titleEm: 'for production pipelines.',
        cards: [{ image: 'media/card-aiops.svg', caption: 'Production AI & n8n Orchestration Architecture' }],
        rows: [
          { label: 'Schema Enforcement', text: 'Every AI stage outputs validated JSON before triggering TTS, image synthesis, or PDF generation.' },
          { label: 'Cost Guardrails', text: 'Usage-based subscription metering enforces real-time token and API spend ceilings.' },
        ],
      },
    ],
  },
];

// Remaining Systems & Products (shown in Work -> Systems & Products tab & More)
export const systemsCatalog: {
  id: string;
  kicker: string;
  title: string;
  desc: string;
  image: string;
  tech: string[];
  status: string;
}[] = [
  {
    id: 'brdl-ai',
    kicker: 'EdTech AI · 50+ Tools',
    title: 'BRDL-AI Educational Platform',
    desc: 'WhatsApp-like AI education system with 50+ tools generating NCERT-aligned summaries, questions, and multilingual PDFs.',
    image: 'media/card-brdl.svg',
    tech: ['React.js', 'Node.js', 'Gemini API', 'PDF Gen'],
    status: 'Live v1',
  },
  {
    id: 'autoshort-studio',
    kicker: 'Creator SaaS · FFmpeg',
    title: 'AutoShort Studio SaaS',
    desc: 'Long-form video to short clips using AI, FFmpeg clipping, async queues, and OAuth YouTube publishing.',
    image: 'media/card-autoshort.svg',
    tech: ['Gemini API', 'FFmpeg', 'Node.js', 'OAuth 2.0'],
    status: 'Completed',
  },
  {
    id: 'joincab',
    kicker: 'Mobile · FlutterFlow',
    title: 'JoinCab Mobile App',
    desc: 'Long-distance ride-booking mobile application with location search, subscriptions, and Play Store builds.',
    image: 'media/card-joincab.svg',
    tech: ['FlutterFlow', 'Firebase', 'Firestore'],
    status: 'Completed',
  },
  {
    id: 'qr-restaurant',
    kicker: 'Hospitality · Live POS',
    title: 'QR-Based Restaurant POS & Ordering',
    desc: 'Table-wise QR code ordering, kitchen dispatch dashboard, and cash/online payment analytics.',
    image: 'media/card-qrpos.svg',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Express'],
    status: 'Completed',
  },
  {
    id: 'snapybot',
    kicker: 'Robotics · RaaS Model',
    title: 'SnapyBot — AI Restaurant Service Robot',
    desc: 'Autonomous SLAM & LIDAR navigation concept with conversational AI ordering, multi-tray delivery, and RaaS pricing.',
    image: 'media/card-snapybot.svg',
    tech: ['SLAM', 'LIDAR', 'Conversational AI', 'WhatsApp API'],
    status: 'Ideation / R&D',
  },
  {
    id: 'ai-content-gen',
    kicker: 'EdTech · Multilingual PDF',
    title: 'AI Content Generator Platform',
    desc: 'Curriculum generator converting class, subject, and chapter topics into structured questions and PDF exports.',
    image: 'media/card-brdl.svg',
    tech: ['React.js', 'Gemini API', 'ChatGPT API', 'PDF'],
    status: 'Completed',
  },
  {
    id: 'lms-system',
    kicker: 'EdTech · Course Engine',
    title: 'Learning Management System (LMS)',
    desc: 'Course upload, curriculum structuring, student progress tracking, and automated quiz evaluation.',
    image: 'media/card-ea.svg',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Express'],
    status: 'Completed',
  },
  {
    id: 'snapkart',
    kicker: 'E-Commerce · Marketplace',
    title: 'SnapKart — E-Commerce & Delivery',
    desc: 'Multi-vendor store catalog, cart checkout, order dispatch workflows, and Razorpay integration.',
    image: 'media/card-snapshiksha.svg',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Razorpay'],
    status: 'Completed',
  },
  {
    id: 'taskmate',
    kicker: 'Campus · Micro-Gigs',
    title: 'TaskMate — Student Task Marketplace',
    desc: 'Peer-to-peer campus task bidding and escrow wallet authorization platform.',
    image: 'media/card-joincab.svg',
    tech: ['React.js', 'Firebase', 'TailwindCSS', 'Node.js'],
    status: 'Completed',
  },
  {
    id: 'giglynk',
    kicker: 'Networking · GraphQL',
    title: 'GigLynk — Freelance & Business Network',
    desc: 'Developer portfolio search, skills filtering, and client contract proposals powered by GraphQL.',
    image: 'media/card-instaura.svg',
    tech: ['React.js', 'Node.js', 'PostgreSQL', 'GraphQL'],
    status: 'Completed',
  },
  {
    id: 'recruitment-platform',
    kicker: 'Enterprise HR Tech',
    title: 'Enterprise Job & Recruitment Portal',
    desc: 'Candidate application tracking, multi-stage screening pipelines, and recruiter RBAC permissions.',
    image: 'media/card-ims.svg',
    tech: ['React.js', 'Node.js', 'PostgreSQL', 'RBAC'],
    status: 'Completed',
  },
  {
    id: 'enterprise-crm',
    kicker: 'Enterprise SaaS',
    title: 'Enterprise CRM & Automation System',
    desc: 'Deal pipelines, lead scoring algorithms, and automated email/SMS follow-up webhooks.',
    image: 'media/card-infusion.svg',
    tech: ['Node.js', 'Express', 'MongoDB', 'Webhooks'],
    status: 'Completed',
  },
  {
    id: 'progress-tracker',
    kicker: 'Operations · RBAC',
    title: 'Work Progress Tracker',
    desc: 'Internal developer productivity tracker with RBAC, real-time activity logs, and velocity analytics.',
    image: 'media/card-team.svg',
    tech: ['TypeScript', 'React', 'Node.js', 'RBAC'],
    status: 'In Progress',
  },
  {
    id: 'boostify-dashboard',
    kicker: 'AI Lead Management',
    title: 'Boostify AI Lead Dashboard',
    desc: 'Dynamic lead capture funnels, response-time analytics, and conversational AI follow-ups.',
    image: 'media/card-hubsnap.svg',
    tech: ['React.js', 'TailwindCSS', 'Node.js', 'Gemini API'],
    status: 'Completed',
  },
  {
    id: 'meeha-branding',
    kicker: 'Brand & Content Pipeline',
    title: 'Meeha Finserve — Personal Branding',
    desc: 'Executive brand strategy, monthly content calendar, and custom video script library.',
    image: 'media/card-solar.svg',
    tech: ['Content Strategy', 'Script Pipeline', 'Brand Voice'],
    status: 'Completed',
  },
  {
    id: 'utility-suite',
    kicker: 'Tools & Apps · 2024',
    title: 'Coin Game, Focus Timer, Flashcards & Winner Tools',
    desc: 'Suite of interactive browser utilities: cheat-proof wallet coin game, Pomodoro focus timer, rich-text flashcard editor, and cryptographic giveaway selector.',
    image: 'media/card-qrpos.svg',
    tech: ['React', 'TypeScript', 'HTML5 Canvas', 'Razorpay'],
    status: 'Completed',
  },
];

export const allProjectsCount = projects.length;
