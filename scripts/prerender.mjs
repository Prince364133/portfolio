import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const fallbackWrapStyle =
  'max-width:960px;margin:0 auto;padding:56px 24px;color:#f5efe8;font-family:Inter,system-ui,sans-serif;line-height:1.65';
const linkStyle = 'color:#ff7a3d';

async function run() {
  const viteServer = await createServer({
    root: rootDir,
    logLevel: 'silent',
    server: { middlewareMode: true },
    appType: 'custom',
  });

  const { princeProfile, caseStudies, systemsCatalog } = await viteServer.ssrLoadModule(
    '/src/data/princePortfolioData.ts'
  );
  const {
    PRINCE_SITE_URL,
    princeServicePages,
    princeArchitectureGuide,
    princeComparisonPage,
    princeRolePages,
  } = await viteServer.ssrLoadModule('/src/data/seoServicesData.ts');
  const { princeArticles } = await viteServer.ssrLoadModule('/src/data/princeArticlesData.ts');
  const { resolvePrinceRouteMeta } = await viteServer.ssrLoadModule('/src/utils/seoHead.ts');
  await viteServer.close();

  const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

  const routeDefs = [
    {
      path: '/',
      markdown: `# ${princeProfile.brandName} — ${princeProfile.fullName} | Full-Stack & AI Software Engineer\n\n${princeProfile.homeAbout.statement}\n\n## Services & Roles\n${princeServicePages.map((s) => `- [${s.h1}](${PRINCE_SITE_URL}/services/${s.slug})`).join('\n')}\n\n## Case Studies\n${caseStudies.map((c) => `- [${c.title}](${PRINCE_SITE_URL}/work/${c.slug}) — ${c.cardDesc}`).join('\n')}\n`,
      bodyHtml: `
        <main style="${fallbackWrapStyle}">
          <p>${escapeHtml(princeProfile.brandName)} · Full-Stack &amp; AI Software Engineer</p>
          <h1>${escapeHtml(princeProfile.fullName)} — ${escapeHtml(princeProfile.hero.headlineLine1)} ${escapeHtml(princeProfile.hero.headlineLine2)}</h1>
          <p>${escapeHtml(princeProfile.hero.subcopy)}</p>
          <p>${escapeHtml(princeProfile.homeAbout.statement)}</p>
          <h2>Engineering Services, Guides &amp; Estimator</h2>
          <ul>
            ${princeServicePages.map((s) => `<li><a href="/services/${s.slug}" style="${linkStyle}">${escapeHtml(s.h1)}</a></li>`).join('\n')}
            <li><a href="/guides/${princeArchitectureGuide.slug}" style="${linkStyle}">${escapeHtml(princeArchitectureGuide.h1)}</a></li>
            <li><a href="/compare/${princeComparisonPage.slug}" style="${linkStyle}">${escapeHtml(princeComparisonPage.h1)}</a></li>
            ${princeRolePages.map((r) => `<li><a href="/roles/${r.slug}" style="${linkStyle}">${escapeHtml(r.h1)}</a></li>`).join('\n')}
            <li><a href="/tools/ai-mvp-roi-estimator" style="${linkStyle}">AI Workflow ROI &amp; MVP Scope Estimator</a></li>
          </ul>
          <h2>Selected Work &amp; Case Studies</h2>
          <ul>
            ${caseStudies.map((c) => `<li><a href="/work/${c.slug}" style="${linkStyle}">${escapeHtml(c.title)}</a> — ${escapeHtml(c.cardDesc)}</li>`).join('\n')}
          </ul>
          <nav aria-label="Primary pages">
            <a href="/about" style="${linkStyle}">About Prince Kumar</a> ·
            <a href="/work" style="${linkStyle}">Work &amp; 28+ Systems</a> ·
            <a href="/resume" style="${linkStyle}">Executive Resume</a> ·
            <a href="/contact" style="${linkStyle}">Contact</a>
          </nav>
        </main>`,
    },
    {
      path: '/about',
      markdown: `# About ${princeProfile.fullName}\n\n${princeProfile.aboutPage.scrubText}\n\n${princeProfile.aboutPage.bentoLead}\n`,
      bodyHtml: `
        <main style="${fallbackWrapStyle}">
          <h1>About ${escapeHtml(princeProfile.fullName)} — ${escapeHtml(princeProfile.aboutPage.bentoTitle)} ${escapeHtml(princeProfile.aboutPage.bentoTitleEm)}</h1>
          <p>${escapeHtml(princeProfile.aboutPage.scrubText)}</p>
          <p>${escapeHtml(princeProfile.aboutPage.bentoLead)}</p>
          <ul>${princeProfile.aboutPage.stats.map((s) => `<li><strong>${escapeHtml(s.value)}</strong> — ${escapeHtml(s.label)}</li>`).join('')}</ul>
        </main>`,
    },
    {
      path: '/work',
      markdown: `# Work & 28+ Systems Built by ${princeProfile.fullName}\n\n## Case Studies\n${caseStudies.map((c) => `- [${c.title}](${PRINCE_SITE_URL}/work/${c.slug}) — ${c.cardDesc}`).join('\n')}\n\n## Full Systems Catalog\n${systemsCatalog.map((sys) => `- **${sys.title}** (${sys.kicker}): ${sys.desc}`).join('\n')}\n`,
      bodyHtml: `
        <main style="${fallbackWrapStyle}">
          <h1>Work &amp; Systems Built by ${escapeHtml(princeProfile.fullName)}</h1>
          <h2>Case Studies &amp; Leadership</h2>
          <ul>${caseStudies.map((c) => `<li><a href="/work/${c.slug}" style="${linkStyle}">${escapeHtml(c.title)}</a> — ${escapeHtml(c.cardDesc)}</li>`).join('')}</ul>
          <h2>28+ Systems Catalog</h2>
          <ul>${systemsCatalog.map((sys) => `<li><strong>${escapeHtml(sys.title)}</strong> (${escapeHtml(sys.kicker)}): ${escapeHtml(sys.desc)}</li>`).join('')}</ul>
        </main>`,
    },
    {
      path: '/contact',
      markdown: `# Contact ${princeProfile.fullName}\n\n- Email: ${princeProfile.email}\n- Phone / WhatsApp: ${princeProfile.phone}\n- Location: ${princeProfile.location}\n`,
      bodyHtml: `
        <main style="${fallbackWrapStyle}">
          <h1>Contact ${escapeHtml(princeProfile.fullName)}</h1>
          <p>Email: <a href="mailto:${escapeHtml(princeProfile.email)}" style="${linkStyle}">${escapeHtml(princeProfile.email)}</a> · WhatsApp: ${escapeHtml(princeProfile.phone)}</p>
          <ul>${princeProfile.contactPage.services.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
        </main>`,
    },
    {
      path: '/resume',
      markdown: `# Executive Resume — ${princeProfile.fullName}\n\nLocation: ${princeProfile.location}\nEmail: ${princeProfile.email}\nPhone: ${princeProfile.phone}\n`,
      bodyHtml: `
        <main style="${fallbackWrapStyle}">
          <h1>Resume — ${escapeHtml(princeProfile.fullName)}</h1>
          <p>Location: ${escapeHtml(princeProfile.location)} · Email: ${escapeHtml(princeProfile.email)} · Phone: ${escapeHtml(princeProfile.phone)}</p>
        </main>`,
    },
    {
      path: '/tools/ai-mvp-roi-estimator',
      markdown: `# AI Workflow ROI & 30-Day MVP Scope Estimator\n\nInteractive calculator at ${PRINCE_SITE_URL}/tools/ai-mvp-roi-estimator.\n`,
      bodyHtml: `
        <main style="${fallbackWrapStyle}">
          <h1>AI Workflow ROI &amp; 30-Day MVP Scope Estimator</h1>
          <p>Calculate weekly team hours reclaimed through n8n and Gemini automation pipelines and preview your recommended full-stack MVP architecture.</p>
        </main>`,
    },
    {
      path: `/guides/${princeArchitectureGuide.slug}`,
      markdown: `# ${princeArchitectureGuide.h1}\n\nUpdated: ${princeArchitectureGuide.updatedDate}\n\n${princeArchitectureGuide.summary}\n\n${princeArchitectureGuide.rows.map((r) => `- **${r.stage}**\n  - Bottleneck: ${r.risk}\n  - Standard: ${r.standard}`).join('\n')}\n`,
      bodyHtml: `
        <main style="${fallbackWrapStyle}">
          <nav aria-label="Breadcrumb"><a href="/" style="${linkStyle}">Home</a> / <a href="/work" style="${linkStyle}">Guides</a> / <span>30-Day Architecture Checklist</span></nav>
          <h1>${escapeHtml(princeArchitectureGuide.h1)}</h1>
          <p>${escapeHtml(princeArchitectureGuide.summary)}</p>
          <ul>${princeArchitectureGuide.rows.map((r) => `<li><strong>${escapeHtml(r.stage)}:</strong> ${escapeHtml(r.standard)} (avoids: ${escapeHtml(r.risk)})</li>`).join('')}</ul>
        </main>`,
    },
    {
      path: `/compare/${princeComparisonPage.slug}`,
      markdown: `# ${princeComparisonPage.h1}\n\nUpdated: ${princeComparisonPage.updatedDate}\n\n${princeComparisonPage.tldr}\n\n${princeComparisonPage.rows.map((r) => `- **${r.dimension}** — Dev Agency: ${r.agency} | Prince Kumar: ${r.prince}`).join('\n')}\n`,
      bodyHtml: `
        <main style="${fallbackWrapStyle}">
          <nav aria-label="Breadcrumb"><a href="/" style="${linkStyle}">Home</a> / <span>Comparison</span></nav>
          <h1>${escapeHtml(princeComparisonPage.h1)}</h1>
          <p>${escapeHtml(princeComparisonPage.tldr)}</p>
          <ul>${princeComparisonPage.rows.map((r) => `<li><strong>${escapeHtml(r.dimension)}:</strong> ${escapeHtml(r.prince)} vs. ${escapeHtml(r.agency)}</li>`).join('')}</ul>
        </main>`,
    },
    ...princeRolePages.map((role) => ({
      path: `/roles/${role.slug}`,
      markdown: `# ${role.h1}\n\n${role.summary}\n\n## Track Record\n${role.highlights.map((h) => `- ${h}`).join('\n')}\n\n## Stack\n${role.stack.join(', ')}\n`,
      bodyHtml: `
        <main style="${fallbackWrapStyle}">
          <nav aria-label="Breadcrumb"><a href="/" style="${linkStyle}">Home</a> / <a href="/resume" style="${linkStyle}">Roles</a> / <span>${escapeHtml(role.eyebrow)}</span></nav>
          <h1>${escapeHtml(role.h1)}</h1>
          <p>${escapeHtml(role.summary)}</p>
          <ul>${role.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>
        </main>`,
    })),
    ...princeServicePages.map((srv) => ({
      path: `/services/${srv.slug}`,
      markdown: `# ${srv.h1}\n\n${srv.heroSummary}\n\n## Capabilities\n${srv.capabilities.map((c) => `- **${c.title}**: ${c.detail}`).join('\n')}\n\n## Stack\n${srv.techStack.join(', ')}\n`,
      bodyHtml: `
        <main style="${fallbackWrapStyle}">
          <nav aria-label="Breadcrumb"><a href="/" style="${linkStyle}">Home</a> / <a href="/work" style="${linkStyle}">Services</a> / <span>${escapeHtml(srv.eyebrow)}</span></nav>
          <h1>${escapeHtml(srv.h1)}</h1>
          <p>${escapeHtml(srv.heroSummary)}</p>
          <ul>${srv.capabilities.map((cap) => `<li><strong>${escapeHtml(cap.title)}:</strong> ${escapeHtml(cap.detail)}</li>`).join('')}</ul>
          ${srv.faqs.map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`).join('')}
        </main>`,
    })),
    ...caseStudies.map((cs) => ({
      path: `/work/${cs.slug}`,
      markdown: `# ${cs.heroTitle} ${cs.heroTitleEm}\n\n${cs.heroSummary}\n\n## Problem\n${cs.problemTurnOutcome.problem}\n\n## Architecture & Execution\n${cs.problemTurnOutcome.turn}\n\n## Outcome\n${cs.problemTurnOutcome.outcome}\n\n## Tech Stack\n${cs.techStack.join(', ')}\n`,
      bodyHtml: `
        <article style="${fallbackWrapStyle}">
          <nav aria-label="Breadcrumb"><a href="/" style="${linkStyle}">Home</a> / <a href="/work" style="${linkStyle}">Work</a> / <span>${escapeHtml(cs.title)}</span></nav>
          <h1>${escapeHtml(cs.heroTitle)} ${escapeHtml(cs.heroTitleEm)}</h1>
          <p>${escapeHtml(cs.heroSummary)}</p>
          <h2>Problem, Turn &amp; Outcome</h2>
          <p>${escapeHtml(cs.problemTurnOutcome.problem)}</p>
          <p>${escapeHtml(cs.problemTurnOutcome.turn)}</p>
          <p>${escapeHtml(cs.problemTurnOutcome.outcome)}</p>
          <ul>${cs.techStack.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
        </article>`,
    })),
  ];

  routeDefs.push(
    {
      path: '/services',
      bodyHtml: `<main style="max-width:960px;margin:0 auto;padding:48px 20px;font-family:Inter,system-ui,sans-serif;color:#f5efe8"><h1>Software Engineering Services — Automation, SaaS, Apps, Websites &amp; System Architecture</h1><p>Direct senior execution by Prince Kumar (PrinceStackBuilder). Request a custom quote.</p><ul>${princeServicePages.map((s) => `<li><a href="/services/${s.slug}" style="color:#ff7a3d">${escapeHtml(s.h1)}</a></li>`).join('')}</ul></main>`,
    },
    {
      path: '/blog',
      bodyHtml: `<main style="max-width:960px;margin:0 auto;padding:48px 20px;font-family:Inter,system-ui,sans-serif;color:#f5efe8"><h1>Software Engineering Blog — Prince Kumar</h1><ul>${princeArticles.map((a) => `<li><a href="/blog/${a.slug}" style="color:#ff7a3d">${escapeHtml(a.h1)}</a> — ${escapeHtml(a.directAnswer)}</li>`).join('')}</ul></main>`,
    },
    ...princeArticles.map((a) => ({
      path: `/blog/${a.slug}`,
      markdown: `# ${a.h1}\n\n${a.directAnswer}\n\n${a.sections.map((sec) => `## ${sec.heading}\n${sec.paragraphs.join('\n')}`).join('\n\n')}\n`,
      bodyHtml: `<article style="max-width:860px;margin:0 auto;padding:48px 20px;font-family:Inter,system-ui,sans-serif;color:#f5efe8"><h1>${escapeHtml(a.h1)}</h1><p><strong>Quick Answer:</strong> ${escapeHtml(a.directAnswer)}</p>${a.sections.map((sec) => `<h2>${escapeHtml(sec.heading)}</h2>${sec.paragraphs.map((par) => `<p>${escapeHtml(par)}</p>`).join('')}`).join('')}</article>`,
    })),
    {
      path: '/privacy',
      bodyHtml: `<main style="max-width:780px;margin:0 auto;padding:48px 20px;font-family:Inter,system-ui,sans-serif;color:#f5efe8"><h1>Privacy Policy — PrinceStackBuilder</h1><p>We collect only voluntary project inquiry details and never sell personal data.</p></main>`,
    },
    {
      path: '/terms',
      bodyHtml: `<main style="max-width:780px;margin:0 auto;padding:48px 20px;font-family:Inter,system-ui,sans-serif;color:#f5efe8"><h1>Terms &amp; Conditions — PrinceStackBuilder</h1><p>All software engineering engagements are scoped via custom quote. Clients own custom application code upon milestone completion.</p></main>`,
    },
  );

  const hreflangSet = new Set(['/', '/services/software-engineer-india', '/services/software-engineer-usa', '/services/software-engineer-uk']);

  for (const r of routeDefs) {
    const meta = resolvePrinceRouteMeta(r.path);
    const mdHref = r.path === '/' ? '/services.md' : `${r.path}.md`;
    const hreflangBlock = hreflangSet.has(r.path)
      ? [
          `<link rel="alternate" hreflang="x-default" href="${PRINCE_SITE_URL}/" />`,
          `<link rel="alternate" hreflang="en-IN" href="${PRINCE_SITE_URL}/services/software-engineer-india" />`,
          `<link rel="alternate" hreflang="en-US" href="${PRINCE_SITE_URL}/services/software-engineer-usa" />`,
          `<link rel="alternate" hreflang="en-GB" href="${PRINCE_SITE_URL}/services/software-engineer-uk" />`,
        ].join('\n  ')
      : '';
    const jsonLdTag = `<script id="prince-jsonld" type="application/ld+json">${JSON.stringify(meta.jsonLd)}</script>`;
    const mdLinkTag = `<link rel="alternate" type="text/markdown" href="${mdHref}" />`;

    let html = baseHtml
      .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`)
      .replace(
        /<meta\s+name="description"[\s\S]*?\/>/i,
        `<meta name="description" content="${escapeHtml(meta.description)}" />`
      )
      .replace(
        /<link\s+rel="canonical"[\s\S]*?\/>/i,
        `<link rel="canonical" href="${escapeHtml(meta.canonical)}" />`
      )
      .replace(
        /<meta\s+property="og:title"[\s\S]*?\/>/i,
        `<meta property="og:title" content="${escapeHtml(meta.title)}" />`
      )
      .replace(
        /<meta\s+property="og:description"[\s\S]*?\/>/i,
        `<meta property="og:description" content="${escapeHtml(meta.description)}" />`
      )
      .replace(
        /<meta\s+property="og:url"[\s\S]*?\/>/i,
        `<meta property="og:url" content="${escapeHtml(meta.canonical)}" />`
      )
      .replace('</head>', `  ${mdLinkTag}\n  ${hreflangBlock}\n  ${jsonLdTag}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${r.bodyHtml}</div>`);

    if (r.path === '/') {
      fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');
    } else {
      const cleanRel = r.path.replace(/^\/+/, '');
      const targetDir = path.join(distDir, cleanRel);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');

      if (r.markdown) {
        const mdPath = path.join(distDir, `${cleanRel}.md`);
        fs.mkdirSync(path.dirname(mdPath), { recursive: true });
        fs.writeFileSync(mdPath, r.markdown, 'utf8');
      }
    }
  }

  const html404 = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <title>404 Page Not Found | Prince Kumar</title>
  </head>
  <body style="background:#0a0705;color:#f5efe8;font-family:Inter,system-ui,sans-serif;padding:64px 20px;text-align:center;">
    <main style="max-width:560px;margin:0 auto;">
      <h1 style="font-size:48px;margin:0;color:#ff7a3d;">404</h1>
      <p style="margin:12px 0 24px;color:#cbd5e1;">That page does not exist on Prince Kumar's portfolio.</p>
      <p><a href="/" style="color:#ff7a3d;font-weight:700;">← Back to Home</a> · <a href="/work" style="color:#ff7a3d;">Explore 28+ Systems</a></p>
    </main>
  </body>
</html>
`;
  fs.writeFileSync(path.join(distDir, '404.html'), html404, 'utf8');

  const today = new Date().toISOString().slice(0, 10);
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routeDefs
  .map((r) => {
    const loc = r.path === '/' ? `${PRINCE_SITE_URL}/` : `${PRINCE_SITE_URL}${r.path}`;
    const priority = r.path === '/' ? '1.0' : r.path.startsWith('/services/') || r.path === '/work' ? '0.9' : '0.8';
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <priority>${priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  console.log(`Prerendered ${routeDefs.length} routes + 404.html + markdown mirrors + sitemap.xml in dist/`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
