import React from 'react';

interface LegalViewProps {
  mode: 'privacy' | 'terms';
  withBase: (route: string) => string;
  onNavigate: (target: string) => void;
}

export const LegalView: React.FC<LegalViewProps> = ({ mode, withBase, onNavigate }) => {
  const isPrivacy = mode === 'privacy';
  return (
    <main className="wrap" style={{ paddingTop: '120px', paddingBottom: '90px', maxWidth: '780px' }}>
      <nav style={{ fontSize: '13px', color: 'var(--t2)', marginBottom: '18px' }}>
        <a href={withBase('/')} onClick={(e) => { e.preventDefault(); onNavigate('/'); }} style={{ color: 'var(--accent)' }}>Home</a> /{' '}
        <span>{isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}</span>
      </nav>
      <h1 className="title" style={{ marginBottom: '18px' }}>
        {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
      </h1>
      {isPrivacy ? (
        <div style={{ color: 'var(--t2)', lineHeight: 1.75 }}>
          <p>PrinceStackBuilder (Prince Kumar) collects only voluntary information you share when inquiring about software engineering, automation, SaaS, app, website, or system architecture services.</p>
          <p>We never sell personal data to third parties. Information shared is used solely to scope projects, respond to inquiries, and deliver contracted engineering work.</p>
        </div>
      ) : (
        <div style={{ color: 'var(--t2)', lineHeight: 1.75 }}>
          <p>All software engineering, automation, SaaS, app, website, and architecture engagements are quoted individually based on defined scope, milestones, and deliverables.</p>
          <p>Unless otherwise agreed in writing, clients receive full ownership of custom application code upon completion of agreed milestone payments. External hosting, API, and cloud usage fees are billed directly to client-owned accounts.</p>
        </div>
      )}
    </main>
  );
};
