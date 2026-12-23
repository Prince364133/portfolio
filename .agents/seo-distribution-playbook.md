# SEO, Backlink & AI-Citation Distribution Playbook — Prince Kumar (PrinceProdStack)

**Current Production URL:** https://prince-portfolio.simplicion-com.workers.dev
**Brand Identity:** `PrinceProdStack` (`@PrinceProdStack` — keep `PrinceProdStack` as one compound word everywhere)
**Sitemap:** https://prince-portfolio.simplicion-com.workers.dev/sitemap.xml
**LLMs Index:** https://prince-portfolio.simplicion-com.workers.dev/llms.txt
**AI Catalog:** https://prince-portfolio.simplicion-com.workers.dev/.well-known/ai-catalog.json
**Pricing & Engagement Scopes:** https://prince-portfolio.simplicion-com.workers.dev/pricing.md

## 0. PrinceProdStack Brand & Handle Claim Kit (`@PrinceProdStack`)
Claim handles in order before registering the custom domain, keeping `PrinceProdStack` spelled as one compound word everywhere:
1. **Social Handles:** Instagram `@princeprodstack`, X `@PrinceProdStack`, GitHub `github.com/princeprodstack`, YouTube `@princeprodstack`, LinkedIn `/in/princeprodstack`.
2. **Custom Domain:** Buy `princeprodstack.com` (and optionally `princeprodstack.dev` as a redirect), bind it in Cloudflare Workers Custom Domains, then replace `https://prince-portfolio.simplicion-com.workers.dev` across `PRINCE_SITE_URL` (`src/data/seoServicesData.ts`), `index.html`, `public/robots.txt`, `public/llms.txt`, `public/llms-full.txt`, and `public/.well-known/ai-catalog.json`.
3. **Unified Display Name:** `Prince | PrinceProdStack` (or `PrinceProdStack | Production Software Engineer` on LinkedIn/YouTube).
4. **GitHub Profile README:** Create `princeprodstack/princeprodstack` README mentioning `PrinceProdStack` and linking straight to the live portfolio.

## 1. Custom Domain Upgrade & Day-1 Search Indexing
1. **Custom Domain Upgrade (Highest Ranking Impact):**
   - Whenever you bind a dedicated custom domain (e.g., `princekumar.dev` or `princegupta.in`) in `wrangler.jsonc`, update `PRINCE_SITE_URL` in `src/data/seoServicesData.ts`, `public/robots.txt`, `public/llms.txt`, and `public/.well-known/ai-catalog.json`, then push `main` to auto-deploy.
2. **Google Search Console (`prince-portfolio.simplicion-com.workers.dev` or custom domain):**
   - Verify property and submit `/sitemap.xml`.
   - Use **URL Inspection → Request Indexing** on `/`, `/work`, `/work/kridaz`, `/work/eaoverseas`, `/services/ai-workflow-automation`, `/guides/zero-to-one-saas-ai-architecture-checklist`, and `/tools/ai-mvp-roi-estimator`.
3. **Bing Webmaster Tools (Feeds ChatGPT Search & Copilot Citations):**
   - Import from Google Search Console in 1 click and submit `/sitemap.xml`.

## 2. Authority Backlinks & Profile Consistency (`link-building` + `ai-seo`)
*Keep identical brand spelling (`Prince Kumar`, `Head of Engineering`, `Saavik Solutions Inc.`) and consistent `sameAs` links across profiles:*
- **GitHub (`https://github.com/Prince364133`):** Set profile website URL to `https://prince-portfolio.simplicion-com.workers.dev` and link `/work/kridaz`, `/work/hubsnap`, and `/tools/ai-mvp-roi-estimator` from pinned repo READMEs.
- **LinkedIn (`https://linkedin.com/in/prince-kumar-055950398`):** Feature `/services/ai-workflow-automation` and `/tools/ai-mvp-roi-estimator`.
- **Developer & Founder Directories (`directory-submissions`):** Peerlist, Dev.to, Hashnode (publish architecture writeups of Kridaz Next.js + Capacitor + Redis failover and Hubsnap Gemini/n8n linking back to `/work/kridaz` and `/work/hubsnap`), Product Hunt / AlternativeTo for shipped utilities.

## 3. Ready-to-Send Peer Cold Outbound (`cold-email` — 35–50 words, Zero AI Tells)
*Quote 3+ verbatim words from the prospect's job post, product page, or changelog in Line 1, keep open tracking off, and stop all follow-ups on reply.*

### Variant A — Founder / SaaS CTO Scoping Zero-to-One Build or AI Workflows
- **Subject:** quick note on your roadmap
- **Body (45 words):**
  > Saw you're hiring for `"<3+ verbatim words from job post or site>"`. After shipping EA Overseas from concept to v1 in 30 days and scaling Kridaz past 1,000 commits, the hardest part is avoiding agency handover debt. Want our 30-day architecture checklist?

### Variant B — Hiring Lead / Engineering Head (Numbered Menu)
- **Subject:** re: AI automation & full-stack build
- **Body (42 words):**
  > Built 28+ full-stack and n8n/Gemini systems across React, Next.js, Node, and Capacitor Android. Easiest way to answer with a number:
  > 1. Send the 30-day v1 architecture checklist
  > 2. Open to a 15-min technical chat this week
  > 3. Not hiring right now

## 4. Earned Media, Tech Podcasts & Engineering Guest Hooks (`public-relations`)
*Keep under 150 words. Lead with a concrete engineering lesson or workflow benchmark.*

- **Story Angle ("Speed Without Agency Debt"):**
  - **Subject:** Shipping a multi-role B2B + B2C SaaS from blank repo to production v1 in 30 days
  - **Pitch (105 words):**
    > Hi [Host / Editor Name], enjoyed your episode/article on `[exact topic]`.
    >
    > Most early SaaS teams burn three months coordinating split contractors across web, Android, payments, and AI workflows. As Head of Engineering overseeing an 8-person web/design/AI team, I saw how a structured developer skill audit plus shared TypeScript + Capacitor + n8n architecture cut concept-to-v1 delivery down to 30 days (including 1,000+ commits on Kridaz and production Gemini pipelines in Hubsnap).
    >
    > Happy to walk readers or listeners through the exact 4-stage architecture checklist and Redis/LLM reliability patterns. Up for a quick guest spot or quote?

## 5. Social Architecture Post (`social` — Zero AI Tells)
> **How we shipped EA Overseas from unstructured idea to live v1 in 30 days (and scaled Kridaz past 1,000 commits).**
>
> At Saavik Solutions Inc., auditing 8 engineers and designers before scaling sprints changed everything. We replaced ad-hoc builds with unified Next.js + TypeScript monorepos, Capacitor Android releases (v1.3.0), Redis failover guards, and production Gemini + n8n automation.
>
> Free AI Workflow ROI & 30-Day MVP Scope Estimator (export a Markdown scoping brief directly):
> https://prince-portfolio.simplicion-com.workers.dev/tools/ai-mvp-roi-estimator

## 6. Weekly SEO & AI-Citation Monitoring Loop (`marketing-loops`)
- **Check Cadence:** Weekly (Mondays, 9:30 AM IST).
- **Acts When:** Any case study, service, or role URL ranks positions 5–18 in GSC for >= 14 days, or AI search queries (`"full-stack nextjs systems architect delhi"`, `"n8n gemini workflow engineer india"`) omit Prince Kumar.
- **Purpose:** Improve organic visibility across engineering leadership, SaaS MVP, and AI automation keywords.
- **Skills Used:** `seo-audit`, `ai-seo`, `copy-editing`.
- **Loop Body:** Review 14-day GSC queries and test 4 AI hiring/architecture prompts; pick up to 2 target pages; sharpen concrete commit/latency/shipping metrics and FAQ/checklist blocks, commit & push `main` (auto-deploys to Cloudflare), and request GSC indexing.
- **Self-Check:** Require >= 50 impressions before modifying page headings so seasonal variance is ignored.
- **State / Idempotency:** Track last updated route and timestamp in `.agents/seo/weekly-loop-state.json` with a 21-day cooldown per route.
- **Stop / Bail-Out:** Stop edits and verify CI/CD immediately if any prerendered route or `.md` mirror returns non-200 HTTP status.
- **Output:** Updated changelog entry + GSC URL inspection list.
