import React, { useMemo, useState } from 'react';
import { princeProfile } from '../../data/princePortfolioData';
import { buildWhatsAppHref, trackEvent } from '../../utils/analytics';

interface PrinceToolViewProps {
  onNavigate: (target: string) => void;
  withBase: (route: string) => string;
}

const WORKFLOW_PROFILES: Record<
  string,
  { stack: string[]; referenceSlug: string; referenceLabel: string; buildWeeks: string; automationFactor: number }
> = {
  'AI Content & Video Pipeline': {
    stack: ['Gemini 2.5 API', 'n8n Orchestrator', 'FFmpeg Worker', 'MongoDB'],
    referenceSlug: '/work/hubsnap',
    referenceLabel: 'Hubsnap Creator OS Case Study',
    buildWeeks: '2–3 weeks',
    automationFactor: 0.72,
  },
  'Zero-to-One SaaS / Web + Android MVP': {
    stack: ['Next.js + TypeScript', 'Node.js / Prisma', 'Capacitor Android', 'Razorpay'],
    referenceSlug: '/work/eaoverseas',
    referenceLabel: 'EA Overseas 30-Day Launch',
    buildWeeks: '3–4 weeks',
    automationFactor: 0.58,
  },
  'Enterprise ERP / HRMS & Analytics': {
    stack: ['React + TypeScript', 'Node.js + RBAC', 'MongoDB / Postgres', 'BI Dashboards'],
    referenceSlug: '/work/ims',
    referenceLabel: '40+ Module IMS Architecture',
    buildWeeks: '4–6 weeks (Modular v1)',
    automationFactor: 0.65,
  },
  'Lead Ops & WhatsApp AI Automation': {
    stack: ['n8n Webhooks', 'WhatsApp Cloud API', 'LLM Qualification', 'CRM Sync'],
    referenceSlug: '/work/ai-team',
    referenceLabel: 'Production AI Workflows',
    buildWeeks: '1–2 weeks',
    automationFactor: 0.78,
  },
};

export const PrinceToolView: React.FC<PrinceToolViewProps> = ({ onNavigate, withBase }) => {
  const [workflowType, setWorkflowType] = useState<string>('AI Content & Video Pipeline');
  const [manualHoursPerWeek, setManualHoursPerWeek] = useState<number>(35);
  const [hourlyRateUsd, setHourlyRateUsd] = useState<number>(25);

  const profile = WORKFLOW_PROFILES[workflowType];

  const estimate = useMemo(() => {
    const hoursSavedWeekly = Math.round(manualHoursPerWeek * profile.automationFactor);
    const hoursSavedMonthly = Math.round(hoursSavedWeekly * 4.3);
    const monthlySavingsUsd = hoursSavedMonthly * hourlyRateUsd;
    const annualSavingsUsd = monthlySavingsUsd * 12;
    return {
      hoursSavedWeekly,
      hoursSavedMonthly,
      monthlySavingsUsd,
      annualSavingsUsd,
    };
  }, [manualHoursPerWeek, hourlyRateUsd, profile.automationFactor]);

  const handleSaveBrief = () => {
    const briefLines = [
      `# AI Workflow ROI & 30-Day MVP Architecture Brief`,
      `Generated via Prince Kumar (${princeProfile.website}/tools/ai-mvp-roi-estimator)`,
      ``,
      `- **Target System:** ${workflowType}`,
      `- **Estimated Timeline:** ${profile.buildWeeks} to Version 1`,
      `- **Manual Team Input:** ${manualHoursPerWeek} hrs/week @ $${hourlyRateUsd}/hr`,
      `- **Weekly Hours Reclaimed:** ~${estimate.hoursSavedWeekly} hrs/week`,
      `- **Monthly Hours Reclaimed:** ~${estimate.hoursSavedMonthly} hrs/month`,
      `- **Estimated Monthly Ops Savings:** $${estimate.monthlySavingsUsd.toLocaleString()}`,
      `- **Estimated Annual Leverage:** $${estimate.annualSavingsUsd.toLocaleString()}`,
      ``,
      `## Recommended Stack`,
      ...profile.stack.map((tech) => `- ${tech}`),
      ``,
      `## Next Step`,
      `- Book Architecture Scoping: ${princeProfile.email} / ${princeProfile.phone}`,
    ].join('\n');

    const blob = new Blob([briefLines], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'prince-kumar-ai-mvp-scope-brief.md';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    trackEvent('lead_magnet_downloaded', { tool: 'prince_estimator', workflowType });
  };

  return (
    <main data-view="tool" id="workPage">
      <header className="pg ab4 rs-hero">
        <div aria-hidden="true" className="mesh">
          <i className="b1" />
          <i className="b2" />
          <i className="b3" />
        </div>
        <div className="wrap ab9-t">
          <nav aria-label="Breadcrumb" className="nx-crumbs">
            <a
              href={withBase('/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
            >
              Home
            </a>
            <i aria-hidden="true">/</i>
            <b aria-current="page">AI ROI &amp; MVP Scope Estimator</b>
          </nav>

          <div className="eyebrow" style={{ marginTop: '14px' }}>
            Free Engineering Planning Utility
          </div>
          <h1 className="pg-title">AI Workflow ROI &amp; MVP Scope Estimator</h1>
          <p className="pg-sub">
            Estimate weekly team hours reclaimed through n8n / AI automation and see the exact full-stack architecture blueprint used across our production launches.
          </p>
        </div>
      </header>

      <div className="wrap" style={{ paddingBottom: '72px' }}>
        <div className="ct9-split" style={{ marginTop: '10px' }}>
          <div className="ct9-panel">
            <span className="ct-tag">Configure Your System</span>
            <h2>Workload Parameters</h2>

            <div className="blk">
              <label className="tagm" htmlFor="wfSelect" style={{ display: 'block', marginBottom: '8px' }}>
                Target System Type
              </label>
              <select
                id="wfSelect"
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  background: '#0a0705',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.16)',
                  fontSize: '14px',
                }}
                value={workflowType}
                onChange={(e) => {
                  setWorkflowType(e.target.value);
                  trackEvent('tool_estimator_updated', { workflow_type: e.target.value });
                }}
              >
                {Object.keys(WORKFLOW_PROFILES).map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            </div>

            <div className="blk">
              <label className="tagm" htmlFor="hrsInput" style={{ display: 'block', marginBottom: '8px' }}>
                Manual Team Hours / Week ({manualHoursPerWeek} hrs)
              </label>
              <input
                id="hrsInput"
                max={200}
                min={5}
                style={{ width: '100%' }}
                type="range"
                value={manualHoursPerWeek}
                onChange={(e) => setManualHoursPerWeek(Number(e.target.value))}
              />
            </div>

            <div className="blk">
              <label className="tagm" htmlFor="rateInput" style={{ display: 'block', marginBottom: '8px' }}>
                Blended Team Hourly Cost ($ USD)
              </label>
              <input
                id="rateInput"
                min={5}
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  background: '#0a0705',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.16)',
                  fontSize: '14px',
                }}
                type="number"
                value={hourlyRateUsd}
                onChange={(e) => setHourlyRateUsd(Number(e.target.value) || 0)}
              />
            </div>
          </div>

          <div className="ct9-panel">
            <span className="ct-tag">Estimated Architecture Impact</span>
            <h2>{profile.buildWeeks} to Version 1</h2>

            <div className="rs-metrics" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', marginTop: '18px' }}>
              <div className="rs-metric">
                <strong>{estimate.hoursSavedWeekly} hrs</strong>
                <span>Weekly hours reclaimed</span>
              </div>
              <div className="rs-metric">
                <strong>{estimate.hoursSavedMonthly} hrs</strong>
                <span>Monthly hours reclaimed</span>
              </div>
              <div className="rs-metric">
                <strong>${estimate.monthlySavingsUsd.toLocaleString()}</strong>
                <span>Est. monthly ops savings</span>
              </div>
              <div className="rs-metric">
                <strong>${estimate.annualSavingsUsd.toLocaleString()}</strong>
                <span>Est. annual leverage</span>
              </div>
            </div>

            <div className="blk">
              <span className="tagm">Recommended Stack</span>
              <div className="wp-tags" style={{ marginTop: '10px' }}>
                {profile.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>

            <div className="rs-actions" style={{ marginTop: '24px' }}>
              <a
                className="btn"
                href={buildWhatsAppHref(
                  princeProfile.whatsappUrl,
                  `Hi Prince, I used your estimator for "${workflowType}" (~${estimate.hoursSavedWeekly} hrs/wk savings) and want to scope v1.`
                )}
                rel="noopener noreferrer"
                target="_blank"
                onClick={() => trackEvent('whatsapp_cta_clicked', { location: 'prince_estimator', workflowType })}
              >
                Scope This Build With Prince ↗
              </a>
              <button className="rs-btn-ghost" onClick={handleSaveBrief} type="button">
                Save Brief (.md) ↓
              </button>
              <a
                className="rs-btn-ghost"
                href={withBase(profile.referenceSlug)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(profile.referenceSlug);
                }}
              >
                {profile.referenceLabel} →
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
