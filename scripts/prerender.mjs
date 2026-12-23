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
  const { PRINCE_SITE_URL, princeServicePages } = await viteServer.ssrLoadModule(
    '/src/data/seoServicesData.ts'
  );
  const { resolvePrinceRouteMeta } = await viteServer.ssrLoadModule('/src/utils/seoHead.ts');
  await viteServer.close();

  const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

  const routeDefs = [
    {
      path: '/',
      bodyHtml: `
        <main class="sr-only">
          <h1>${escapeHtml(princeProfile.fullName)} — ${escapeHtml(princeProfile.hero.headlineLine1)} ${escapeHtml(princeProfile.hero.headlineLine2)}</h1>
          <p>${escapeHtml(princeProfile.hero.subcopy)}</p>
          <p>${escapeHtml(princeProfile.homeAbout.statement)}</p>
          <h2>Engineering Services &amp; Free Estimator</h2>
          <ul>
            ${princeServicePages.map((s) => `<li><a href="/services/${s.slug}">${escapeHtml(s.h1)}</a></li>`).join('\n')}
            <li><a href="/tools/ai-mvp-roi-estimator">AI Workflow ROI &amp; MVP Scope Estimator</a></li>
          </ul>
          <h2>Selected Work &amp; Case Studies</h2>
          <ul>
            ${caseStudies.map((c) => `<li><a href="/work/${c.slug}">${escapeHtml(c.title)}</a> — ${escapeHtml(c.cardDesc)}</li>`).join('\n')}
          </ul>
          <nav aria-label="Primary pages">
            <a href="/about">About Prince Kumar</a> ·
            <a href="/work">Work &amp; 28+ Systems</a> ·
            <a href="/resume">Executive Resume</a> ·
            <a href="/contact">Contact</a>
          </nav>
        </main>`,
    },
    {
      path: '/about',
      bodyHtml: `
        <main class="sr-only">
          <h1>About ${escapeHtml(princeProfile.fullName)} — ${escapeHtml(princeProfile.aboutPage.bentoTitle)} ${escapeHtml(princeProfile.aboutPage.bentoTitleEm)}</h1>
          <p>${escapeHtml(princeProfile.aboutPage.scrubText)}</p>
          <p>${escapeHtml(princeProfile.aboutPage.bentoLead)}</p>
          <ul>${princeProfile.aboutPage.stats.map((s) => `<li><strong>${escapeHtml(s.value)}</strong> — ${escapeHtml(s.label)}</li>`).join('')}</ul>
        </main>`,
    },
    {
      path: '/work',
      bodyHtml: `
        <main class="sr-only">
          <h1>Work &amp; Systems Built by ${escapeHtml(princeProfile.fullName)}</h1>
          <h2>Case Studies &amp; Leadership</h2>
          <ul>${caseStudies.map((c) => `<li><a href="/work/${c.slug}">${escapeHtml(c.title)}</a> — ${escapeHtml(c.cardDesc)}</li>`).join('')}</ul>
          <h2>28+ Systems Catalog</h2>
          <ul>${systemsCatalog.map((sys) => `<li><strong>${escapeHtml(sys.title)}</strong> (${escapeHtml(sys.kicker)}): ${escapeHtml(sys.desc)}</li>`).join('')}</ul>
        </main>`,
    },
    {
      path: '/contact',
      bodyHtml: `
        <main class="sr-only">
          <h1>Contact ${escapeHtml(princeProfile.fullName)}</h1>
          <p>Email: <a href="mailto:${escapeHtml(princeProfile.email)}">${escapeHtml(princeProfile.email)}</a> · WhatsApp: ${escapeHtml(princeProfile.phone)}</p>
          <ul>${princeProfile.contactPage.services.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
        </main>`,
    },
    {
      path: '/resume',
      bodyHtml: `
        <main class="sr-only">
          <h1>Resume — ${escapeHtml(princeProfile.fullName)}</h1>
          <p>Location: ${escapeHtml(princeProfile.location)} · Email: ${escapeHtml(princeProfile.email)} · Phone: ${escapeHtml(princeProfile.phone)}</p>
        </main>`,
    },
    {
      path: '/tools/ai-mvp-roi-estimator',
      bodyHtml: `
        <main class="sr-only">
          <h1>AI Workflow ROI &amp; 30-Day MVP Scope Estimator</h1>
          <p>Calculate weekly team hours reclaimed through n8n and Gemini automation pipelines and preview your recommended full-stack MVP architecture.</p>
        </main>`,
    },
    ...princeServicePages.map((srv) => ({
      path: `/services/${srv.slug}`,
      bodyHtml: `
        <main class="sr-only">
          <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/work">Services</a> / <span>${escapeHtml(srv.eyebrow)}</span></nav>
          <h1>${escapeHtml(srv.h1)}</h1>
          <p>${escapeHtml(srv.heroSummary)}</p>
          <ul>${srv.capabilities.map((cap) => `<li><strong>${escapeHtml(cap.title)}:</strong> ${escapeHtml(cap.detail)}</li>`).join('')}</ul>
          ${srv.faqs.map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`).join('')}
        </main>`,
    })),
    ...caseStudies.map((cs) => ({
      path: `/work/${cs.slug}`,
      bodyHtml: `
        <article class="sr-only">
          <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/work">Work</a> / <span>${escapeHtml(cs.title)}</span></nav>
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

  for (const r of routeDefs) {
    const meta = resolvePrinceRouteMeta(r.path);
    const jsonLdTag = `<script id="prince-jsonld" type="application/ld+json">${JSON.stringify(meta.jsonLd)}</script>`;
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
      .replace('</head>', `${jsonLdTag}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${r.bodyHtml}</div>`);

    if (r.path === '/') {
      fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');
    } else {
      const targetDir = path.join(distDir, r.path.replace(/^\/+/, ''));
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
    }
  }

  const today = '2026-12-23';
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
  console.log(`Prerendered ${routeDefs.length} routes and generated sitemap.xml in dist/`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
