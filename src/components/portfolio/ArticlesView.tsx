import React from 'react';
import { princeArticles } from '../../data/princeArticlesData';

interface ArticlesViewProps {
  slug?: string;
  withBase: (route: string) => string;
  onNavigate: (target: string) => void;
}

export const ArticlesView: React.FC<ArticlesViewProps> = ({ slug, withBase, onNavigate }) => {
  if (!slug) {
    return (
      <main className="wrap" style={{ paddingTop: '120px', paddingBottom: '90px' }}>
        <div className="eyebrow" style={{ marginBottom: '12px' }}>Engineering Blog &amp; Technical Guides</div>
        <h1 className="title" style={{ marginBottom: '16px' }}>
          Playbooks on Automation, SaaS &amp; <em>System Architecture.</em>
        </h1>
        <p style={{ maxWidth: '720px', color: 'var(--t2)', lineHeight: 1.6, marginBottom: '36px' }}>
          Practical engineering breakdowns by Prince Kumar (PrinceStackBuilder) based on real shipped production systems.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '20px' }}>
          {princeArticles.map((a) => (
            <a
              key={a.slug}
              href={withBase(`/blog/${a.slug}`)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/blog/${a.slug}`);
              }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                padding: '22px',
                borderRadius: '18px',
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(255,255,255,0.03)',
                color: 'inherit',
                textDecoration: 'none',
              }}
            >
              <span className="tagm" style={{ color: 'var(--accent)' }}>{a.category} · {a.readTime}</span>
              <h2 style={{ margin: 0, fontSize: '19px', lineHeight: 1.3 }}>{a.h1}</h2>
              <p style={{ margin: 0, color: 'var(--t2)', fontSize: '13.5px', lineHeight: 1.55, flex: 1 }}>{a.directAnswer}</p>
              <span style={{ color: 'var(--accent)', fontSize: '13px', fontWeight: 600 }}>Read Guide →</span>
            </a>
          ))}
        </div>
      </main>
    );
  }

  const article = princeArticles.find((a) => a.slug === slug);
  if (!article) return null;

  return (
    <article className="wrap" style={{ paddingTop: '120px', paddingBottom: '90px', maxWidth: '820px' }}>
      <nav aria-label="Breadcrumb" style={{ fontSize: '13px', color: 'var(--t2)', marginBottom: '18px' }}>
        <a href={withBase('/')} onClick={(e) => { e.preventDefault(); onNavigate('/'); }} style={{ color: 'var(--accent)' }}>Home</a> /{' '}
        <a href={withBase('/blog')} onClick={(e) => { e.preventDefault(); onNavigate('/blog'); }} style={{ color: 'var(--accent)' }}>Blog</a> /{' '}
        <span>{article.category}</span>
      </nav>
      <div className="eyebrow" style={{ marginBottom: '10px' }}>{article.category} · {article.readTime} · Updated {article.updatedDate}</div>
      <h1 className="title" style={{ marginBottom: '18px' }}>{article.h1}</h1>
      <p style={{ padding: '18px 20px', borderRadius: '14px', border: '1px solid rgba(255,122,24,0.3)', background: 'rgba(255,122,24,0.06)', lineHeight: 1.65, fontSize: '15px', marginBottom: '30px' }}>
        <strong>Quick Answer:</strong> {article.directAnswer}
      </p>
      {article.sections.map((sec) => (
        <section key={sec.heading} style={{ marginBottom: '28px' }}>
          <h2 style={{ fontSize: '22px', marginBottom: '10px' }}>{sec.heading}</h2>
          {sec.paragraphs.map((p, i) => (
            <p key={i} style={{ color: 'var(--t2)', lineHeight: 1.7, marginBottom: '12px' }}>{p}</p>
          ))}
          {sec.bullets && (
            <ul style={{ color: 'var(--t2)', lineHeight: 1.7, paddingLeft: '20px' }}>
              {sec.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          )}
        </section>
      ))}
      <div style={{ marginTop: '36px', padding: '24px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.03)' }}>
        <h3 style={{ margin: '0 0 8px' }}>Need this built in production?</h3>
        <p style={{ margin: '0 0 14px', color: 'var(--t2)', fontSize: '14px' }}>
          Explore the matching engineering service or request a custom quote directly from Prince Kumar.
        </p>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <a href={withBase(`/services/${article.relatedServiceSlug}`)} onClick={(e) => { e.preventDefault(); onNavigate(`/services/${article.relatedServiceSlug}`); }} style={{ color: 'var(--accent)', fontWeight: 600 }}>
            View Service →
          </a>
          <a href={withBase('/contact')} onClick={(e) => { e.preventDefault(); onNavigate('/contact'); }} style={{ color: 'inherit', fontWeight: 600 }}>
            Request Custom Quote →
          </a>
        </div>
      </div>
    </article>
  );
};
