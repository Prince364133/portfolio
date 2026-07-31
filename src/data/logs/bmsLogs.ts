import { WorkLogEntry } from '../../types';

export const bmsLogs: WorkLogEntry[] = [
  {
    id: "log-feb-23",
    date: "2026-02-23",
    month: "February 2026",
    week: "Week 1 (Feb 23 - Feb 28, 2026)",
    title: "Company Onboarding & Initial Technical Landscape Diagnostic",
    category: "onboarding",
    companyId: "saavik",
    projectId: "bms",
    summary: "Joined company via ESA Consulting contract and deployed to Saavik Solutions as Lead Engineer & Product Strategist. Initiated comprehensive codebase & team diagnostic.",
    details: [
      "Formally onboarded to Saavik Solutions technical management",
      "Conducted codebase walkthroughs for BMS Monorepo and EA Overseas repositories",
      "Evaluated active developer roles and current project completion percentages",
      "Identified critical need for team skill auditing, standardized API docs, and unified sprint governance"
    ],
    deliverables: ["Initial Codebase Diagnostic Report", "Technical Onboarding Roadmap"],
    impactScore: "Critical"
  },
  {
    id: "log-feb-24",
    date: "2026-02-24",
    month: "February 2026",
    week: "Week 1 (Feb 23 - Feb 28, 2026)",
    title: "BMS Backend & Deployment Bottleneck Identification",
    category: "architecture",
    companyId: "saavik",
    projectId: "bms",
    summary: "Deep-dive diagnostic into Srikar's BMS backend codebase and Shiva's mobile app components.",
    details: [
      "Identified Srikar's backend blockers: lack of OpenAPI/Swagger docs causing frontend-backend integration stalls",
      "Uncovered AWS infrastructure deployment loops delaying release cycles",
      "Evaluated EA Overseas frontend progress with Prasenjeet and mapped out missing API requirements"
    ],
    deliverables: ["Backend Architecture Audit Notes", "EA Overseas API Mapping Sheet"],
    impactScore: "High"
  },
  {
    id: "log-feb-25",
    date: "2026-02-25",
    month: "February 2026",
    week: "Week 1 (Feb 23 - Feb 28, 2026)",
    title: "Vendor Admin Panel Wireframing & Minimalistic UI/UX Prompting",
    category: "strategy",
    companyId: "saavik",
    projectId: "bms",
    summary: "Authored Google/Industry-grade wireframing prompt and minimalist flow specification for the BMS Vendor Admin Panel.",
    details: [
      "Designed complete vendor workflow specification for ground owners to manage venue bookings and pricing",
      "Authored 23-year wireframe expert AI prompt for minimal, high-conversion UI/UX",
      "Assigned Vendor Admin Panel login and dashboard implementation task to Manish Goud"
    ],
    deliverables: ["Vendor Admin Panel Wireframe Spec", "Task Assignment for Manish"],
    impactScore: "High"
  },
  {
    id: "log-feb-27",
    date: "2026-02-27",
    month: "February 2026",
    week: "Week 1 (Feb 23 - Feb 28, 2026)",
    title: "Strategic Alignment Meeting with Saavik Leadership",
    category: "meeting",
    companyId: "saavik",
    projectId: "bms",
    summary: "High-level strategic meeting with Saavik executive leadership to define BMS business model and wallet features.",
    details: [
      "Finalized BMS Subscription Model for venue vendors and premium users",
      "Established 500 coin minimum wallet balance rule for booking eligibility",
      "Approved OCR / screenshot data extraction pipeline for automated user profile data pulling"
    ],
    meetingAttendees: ["Prince (Lead Engineer)", "Saavik Executive Stakeholders", "Product Strategy Team"],
    deliverables: ["27th Feb Meeting Notes Document", "Monetization & Wallet Architecture Spec"],
    impactScore: "Strategic"
  },
  {
    id: "log-feb-28-mar-1",
    date: "2026-02-28",
    month: "February 2026",
    week: "Week 1 (Feb 23 - Feb 28, 2026)",
    title: "Execution of Mandatory Team Skill & Technical Audit",
    category: "audit",
    companyId: "saavik",
    projectId: "bms",
    summary: "Formulated and issued the Mandatory Team Information & Skill Audit Form to all 8 team members.",
    details: [
      "Collected and analyzed audit responses from Srikar, Prasenjeet, Manish, Sampad, Shiva, Vamshidhar, Vikas, and Manikanth",
      "Compiled team audit notes and master matrix (`team audit table.xlsx`)",
      "Categorized primary vs secondary skills, working hours, and task restriction guidelines per developer"
    ],
    deliverables: ["Mandatory Team Information & Skill Audit Form", "team audit table.xlsx", "team audit notes.docx"],
    impactScore: "Critical"
  },
  {
    id: "log-mar-01",
    date: "2026-03-01",
    month: "March 2026",
    week: "Week 2 (Mar 1 - Mar 7, 2026)",
    title: "1-Week Action Plan & Owner-Assigned Sprint Roadmap",
    category: "sprint",
    companyId: "saavik",
    projectId: "bms",
    summary: "Published 1-Week BMS Action Plan and 14-day sprint roadmap with owner deadlines.",
    details: [
      "Identified organizational blockers for Founder: Razorpay merchant account, AWS company account, DLT registration",
      "Mandated Srikar publish Swagger/OpenAPI documentation for all existing endpoints (Days 3-5)",
      "Assigned Sampad to create Figma component library for BMS mobile screens (Days 3-7)",
      "Assigned Vikas to refactor 10-12 Flutter screens to Riverpod state management",
      "Assigned Shiva to write design spec for opponent-matching algorithm"
    ],
    deliverables: ["1 WEEK PLAN.docx", "BMS Sprint Roadmap"],
    impactScore: "Critical"
  },
  {
    id: "log-mar-05",
    date: "2026-03-05",
    month: "March 2026",
    week: "Week 2 (Mar 1 - Mar 7, 2026)",
    title: "Formulation of BMS Emergency Execution Plan & Master Timeline",
    category: "architecture",
    companyId: "saavik",
    projectId: "bms",
    summary: "Drafted Emergency Execution Plan and Master Engineering Timeline addressing system stability and release schedule.",
    details: [
      "Defined ground onboarding and venue booking API contracts",
      "Architected rating & review system and nearby venue map search query",
      "Designed vendor payout workflow and DigiLocker SurePass integration workflow",
      "Established mandatory Friday code review cadence led by Prince & Srikar"
    ],
    deliverables: ["🔴 BMS EMERGENCY EXECUTION PLAN.docx", "📄 MASTER ENGINEERING TIMELINE.docx"],
    impactScore: "Critical"
  },
  {
    id: "log-bms-mar-apr",
    date: "2026-04-05",
    month: "April 2026",
    week: "Week 1 (Apr 1 - Apr 7, 2026)",
    title: "BMS Web Redesign & Flutter Mobile App Screen Sign-Off",
    category: "sprint",
    companyId: "saavik",
    projectId: "bms",
    summary: "Executed complete UI/UX web redesign and Flutter mobile app screen design for BookMySportz.",
    details: [
      "Redesigned web platform homepage and core booking flows from scratch",
      "Coordinated design implementation between Figma designer (Sampad) and frontend engineers",
      "Designed UI screens for Flutter-based mobile app (Android & iOS) and secured Saavik stakeholder sign-off",
      "Assisted Shiva & Srikar with backend debugging and deployment strategy"
    ],
    deliverables: ["BMS Web UI Redesign", "BMS Flutter App Screen Design Package"],
    impactScore: "High"
  }
];
