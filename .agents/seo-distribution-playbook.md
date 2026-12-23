# SEO, Backlink & AI-Citation Distribution Playbook — Prince Kumar

**Current Production URL:** https://prince-portfolio.simplicion-com.workers.dev
**Sitemap:** https://prince-portfolio.simplicion-com.workers.dev/sitemap.xml
**LLMs Index:** https://prince-portfolio.simplicion-com.workers.dev/llms.txt

## 1. Domain Upgrade Recommendation (Highest Impact Next Step)
- Search engines and AI engines rank dedicated custom domains (e.g., `princekumar.dev`, `princegupta.in`, or `prince.simplicion.com`) significantly higher than shared `.workers.dev` subdomains.
- Whenever ready, bind your chosen Cloudflare custom domain in `wrangler.jsonc` and update `PRINCE_SITE_URL` in `src/data/seoServicesData.ts` + `public/robots.txt` + `public/llms.txt`.

## 2. Search Engine Indexing Setup (Day 1)
1. **Google Search Console:** Add property and submit `https://prince-portfolio.simplicion-com.workers.dev/sitemap.xml`. Inspect and request indexing for `/`, `/work`, `/work/kridaz`, `/services/ai-workflow-automation`, and `/tools/ai-mvp-roi-estimator`.
2. **Bing Webmaster Tools:** Import from GSC and verify `sitemap.xml` so ChatGPT Search & Copilot index all 12 case studies and 4 service pages.

## 3. Authority Backlinks & Profile Consistency (`link-building` + `ai-seo`)
*Consistent `sameAs` links across GitHub, LinkedIn, and directories increase AI shortlist probability:*
- **GitHub (`https://github.com/Prince364133`):** Update profile Website URL to `https://prince-portfolio.simplicion-com.workers.dev` and link relevant case studies (`/work/kridaz`, `/work/hubsnap`) from repo READMEs.
- **LinkedIn (`https://linkedin.com/in/prince-kumar-055950398`):** Link `https://prince-portfolio.simplicion-com.workers.dev/services/ai-workflow-automation` and `/tools/ai-mvp-roi-estimator` in the Featured section.
- **Dev & Founder Directories:** Peerlist, Dev.to, Hashnode (publish architecture breakdowns of Kridaz Turborepo + Capacitor and Hubsnap Gemini/n8n linking back to `/work/kridaz` and `/work/hubsnap`), Product Hunt / AlternativeTo (for shipped utilities).

## 4. Ready-to-Post LinkedIn / X Architecture Breakdown (`social` — Zero AI Tells)
> **How we shipped EA Overseas from unstructured idea to live v1 in 30 days (and scaled Kridaz past 1,000 commits).**
>
> At Saavik Solutions Inc., auditing 8 engineers and designers before scaling sprints changed everything. We replaced ad-hoc builds with unified Next.js + TypeScript monorepos, Capacitor Android releases (v1.3.0), Redis failover guards, and production Gemini + n8n automation.
>
> I put together full system breakdowns plus a free AI Workflow ROI & 30-Day MVP Scope Estimator for founders scoping new builds:
> https://prince-portfolio.simplicion-com.workers.dev/tools/ai-mvp-roi-estimator
