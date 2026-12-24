import React from 'react';
import { princeServicePages } from '../../data/seoServicesData';

interface ServicesHubViewProps {
  withBase: (route: string) => string;
  onNavigate: (target: string) => void;
}

const corePillars = [
  {
    slug: 'ai-workflow-automation',
    badge: 'Automation',
    title: 'AI & Workflow Automation',
    summary: 'n8n orchestration, Gemini/OpenAI pipelines, RAG knowledge bases, FFmpeg workers & WhatsApp automation.',
  },
  {
    slug: 'zero-to-one-saas-mvp',
    badge: 'SaaS',
    title: 'SaaS & MVP Engineering',
    summary: 'Concept-to-v1 SaaS web platforms with auth, multi-tenant schemas, Razorpay/Stripe billing & fast launch.',
  },
  {
    slug: 'app-development',
    badge: 'Apps',
    title: 'App Development (Web & Android)',
    summary: 'Single-codebase React/TypeScript web apps and production Capacitor Android builds with real-time APIs.',
  },
  {
    slug: 'website-builder',
    badge: 'Websites',
    title: 'Website Builder & Next.js SEO',
    summary: 'High-speed, prerendered custom business websites and landing pages engineered for Google & AI Search.',
  },
  {
    slug: 'system-architecture',
    badge: 'Architecture',
    title: 'System Architecture & APIs',
    summary: 'Scalable backend design, RBAC security, database indexing, Redis failover, queues & codebase audits.',
  },
  {
    slug: 'enterprise-erp-architecture',
    badge: 'Enterprise',
    title: 'Custom ERP, HRMS & BI Suites',
    summary: 'Unified 40+ module internal management suites spanning billing, GST, operations & live analytics.',
  },
];

export const ServicesHubView: React.FC<ServicesHubViewProps> = ({ withBase, onNavigate }) => {
  return (
    <main className="wrap" style={{ paddingTop: '120px', paddingBottom: '90px' }}>
      <div className="eyebrow" style={{ marginBottom: '12px' }}>
        Software Engineering Services · Request Custom Quote
      </div>
      <h1 className="title" style={{ marginBottom: '18px' }}>
        Automation, SaaS, Apps, Websites &amp; <em>System Architecture.</em>
      </h1>
      <p style={{ maxWidth: '760px', color: 'var(--t2)', lineHeight: 1.65, fontSize: '16px', marginBottom: '36px' }}>
        Direct senior Software Engineer execution by Prince Kumar (PrinceStackBuilder). Every engagement is scoped transparently around your architecture, timeline, and business outcomes — no agency hand-offs.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '20px',
          marginBottom: '48px',
        }}
      >
        {corePillars.map((p) => (
          <a
            key={p.slug}
            href={withBase(`/services/${p.slug}`)}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/services/${p.slug}`);
            }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              padding: '24px',
              borderRadius: '20px',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.03)',
              textDecoration: 'none',
              color: 'inherit',
            }}
          >
            <span className="tagm" style={{ color: 'var(--accent)' }}>{p.badge}</span>
            <h2 style={{ margin: 0, fontSize: '20px', lineHeight: 1.25 }}>{p.title}</h2>
            <p style={{ margin: 0, color: 'var(--t2)', fontSize: '14px', lineHeight: 1.55, flex: 1 }}>{p.summary}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px', fontSize: '13px', fontWeight: 600 }}>
              <span style={{ color: 'var(--accent)' }}>Request Custom Quote</span>
              <span>View Details →</span>
            </div>
          </a>
        ))}
      </div>

      <section style={{ padding: '28px', borderRadius: '20px', border: '1px solid rgba(255,122,24,0.28)', background: 'rgba(255,122,24,0.06)' }}>
        <h2 style={{ margin: '0 0 8px', fontSize: '22px' }}>Working with International Teams</h2>
        <p style={{ margin: '0 0 18px', color: 'var(--t2)', fontSize: '14px', lineHeight: 1.6 }}>
          Available for remote consulting, architecture audits, and full product delivery across India, the United States, the United Kingdom, and Europe.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          {princeServicePages
            .filter((s) => s.slug.startsWith('software-engineer-'))
            .map((s) => (
              <a
                key={s.slug}
                href={withBase(`/services/${s.slug}`)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/services/${s.slug}`);
                }}
                style={{
                  padding: '10px 16px',
                  borderRadius: '999px',
                  border: '1px solid rgba(255,255,255,0.16)',
                  color: 'inherit',
                  textDecoration: 'none',
                  fontSize: '13px',
                  fontWeight: 600,
                }}
              >
                {s.h1} →
              </a>
            ))}
        </div>
      </section>
    </main>
  );
};
