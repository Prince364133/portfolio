const SITE = 'https://prince-portfolio.simplicion-com.workers.dev';
const urls = [
  '/',
  '/services',
  '/services/ai-workflow-automation',
  '/services/zero-to-one-saas-mvp',
  '/services/app-development',
  '/services/website-builder',
  '/services/system-architecture',
  '/services/enterprise-erp-architecture',
  '/services/software-engineer-india',
  '/services/software-engineer-usa',
  '/services/software-engineer-uk',
  '/blog',
  '/tools/ai-mvp-roi-estimator',
  '/privacy',
  '/terms',
  '/robots.txt',
  '/llms.txt',
  '/sitemap.xml',
  '/.well-known/ai-catalog.json',
];

async function run() {
  let failures = 0;
  for (const path of urls) {
    const res = await fetch(SITE + path, { redirect: 'follow' });
    console.log(res.status, SITE + path);
    if (res.status !== 200) failures++;
  }
  if (failures > 0) {
    console.error(`SEO Check Failed: ${failures} endpoint(s) returned non-200.`);
    process.exit(1);
  }
  console.log(`All ${urls.length} PrinceStackBuilder SEO endpoints healthy (HTTP 200).`);
}
run();
