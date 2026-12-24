import { caseStudies, princeProfile } from '../data/princePortfolioData';
import { princeArticles } from '../data/princeArticlesData';
import {
  PRINCE_SITE_URL,
  princeArchitectureGuide,
  princeComparisonPage,
  princeRolePages,
  princeSeoRouteMeta,
  princeServicePages,
} from '../data/seoServicesData';

export interface ResolvedPrinceSeo {
  title: string;
  description: string;
  canonical: string;
  ogType?: string;
  jsonLd: Record<string, unknown>;
}

const personNode = {
  '@type': 'Person',
  '@id': `${PRINCE_SITE_URL}/#person`,
  name: princeProfile.fullName,
  alternateName: [princeProfile.brandName, princeProfile.brandAltName],
  jobTitle: 'Full-Stack & AI Software Engineer · Head of Engineering',
  description:
    'Full-stack and AI software engineer who architects, builds, and ships production-grade software, SaaS platforms, and automation systems fast.',
  url: `${PRINCE_SITE_URL}/`,
  image: `${PRINCE_SITE_URL}/media/prince-avatar-600.jpg`,
  email: `mailto:${princeProfile.email}`,
  telephone: princeProfile.phone,
  sameAs: Array.from(
    new Set([princeProfile.linkedin, princeProfile.github, princeProfile.website].filter(Boolean))
  ),
  knowsAbout: [
    'Software Engineering',
    'Full-Stack Development',
    'System Architecture',
    'Artificial Intelligence',
    'AI Automation',
    'SaaS Engineering',
    'Production Deployment',
    'Next.js & TypeScript',
    'n8n Automation Pipelines',
    'Web & Android App Development',
    'Custom Website Builder & Next.js SEO',
    'Enterprise ERP & RBAC Architecture',
    'Capacitor Cross-Platform Apps',
  ],
};

export function resolvePrinceRouteMeta(route: string): ResolvedPrinceSeo {
  const cleanEarly = route === '/' ? '/' : route.replace(/\/+$/, '');
  if (cleanEarly.startsWith('/blog/')) {
    const slug = cleanEarly.slice('/blog/'.length);
    const art = princeArticles.find((a) => a.slug === slug);
    if (art) {
      const canonical = `${PRINCE_SITE_URL}/blog/${art.slug}`;
      return {
        title: art.titleTag,
        description: art.metaDescription,
        canonical,
        ogType: 'article',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            personNode,
            {
              '@type': 'Article',
              headline: art.h1,
              description: art.metaDescription,
              author: { '@id': `${PRINCE_SITE_URL}/#person` },
              dateModified: art.updatedDate,
              datePublished: art.updatedDate,
              mainEntityOfPage: canonical,
              image: `${PRINCE_SITE_URL}/media/prince-avatar-600.jpg`,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${PRINCE_SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Blog', item: `${PRINCE_SITE_URL}/blog` },
                { '@type': 'ListItem', position: 3, name: art.h1, item: canonical },
              ],
            },
          ],
        },
      };
    }
  }
  const clean = route === '/' ? '/' : route.replace(/\/+$/, '');

  if (princeSeoRouteMeta[clean]) {
    const base = princeSeoRouteMeta[clean];
    const canonical = clean === '/' ? `${PRINCE_SITE_URL}/` : `${PRINCE_SITE_URL}${clean}`;
    const graph: Record<string, unknown>[] = [
      personNode,
      {
        '@type': 'WebSite',
        '@id': `${PRINCE_SITE_URL}/#website`,
        name: princeProfile.brandName,
        alternateName: [princeProfile.brandAltName],
        description:
          'Personal brand and software engineering portfolio of Prince Kumar — full-stack and AI production systems.',
        inLanguage: 'en',
        publisher: { '@id': `${PRINCE_SITE_URL}/#person` },
        url: `${PRINCE_SITE_URL}/`,
      },
    ];
    if (clean === '/') {
      graph.push({
        '@type': 'ProfilePage',
        '@id': `${PRINCE_SITE_URL}/#profilepage`,
        url: `${PRINCE_SITE_URL}/`,
        name: `${princeProfile.brandName} — ${princeProfile.fullName}`,
        inLanguage: 'en',
        isPartOf: { '@id': `${PRINCE_SITE_URL}/#website` },
        mainEntity: { '@id': `${PRINCE_SITE_URL}/#person` },
      });
      const featured = caseStudies.filter((c) => c.featuredOnHome);
      graph.push({
        '@type': 'ItemList',
        name: `Selected Production Systems by ${princeProfile.brandName}`,
        itemListElement: featured.map((cs, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: cs.title,
          url: `${PRINCE_SITE_URL}/work/${cs.slug}`,
        })),
      });
    } else if (clean === '/tools/ai-mvp-roi-estimator') {
      graph.push({
        '@type': 'WebApplication',
        name: 'AI Workflow ROI & 30-Day MVP Scope Estimator',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Web',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      });
    } else {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${PRINCE_SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: base.title.split('|')[0].trim(), item: canonical },
        ],
      });
    }
    return {
      title: base.title,
      description: base.description,
      canonical,
      ogType: clean === '/' ? 'profile' : 'website',
      jsonLd: { '@context': 'https://schema.org', '@graph': graph },
    };
  }

  if (clean.startsWith('/services/')) {
    const slug = clean.replace('/services/', '');
    const srv = princeServicePages.find((s) => s.slug === slug);
    if (srv) {
      const canonical = `${PRINCE_SITE_URL}/services/${srv.slug}`;
      return {
        title: srv.titleTag,
        description: srv.metaDescription,
        canonical,
        ogType: 'website',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            personNode,
            {
              '@type': 'Service',
              name: srv.h1,
              description: srv.metaDescription,
              url: canonical,
              provider: { '@id': `${PRINCE_SITE_URL}/#person` },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${PRINCE_SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: srv.h1, item: canonical },
              ],
            },
          ],
        },
      };
    }
  }

  if (clean === `/guides/${princeArchitectureGuide.slug}`) {
    const canonical = `${PRINCE_SITE_URL}/guides/${princeArchitectureGuide.slug}`;
    return {
      title: princeArchitectureGuide.titleTag,
      description: princeArchitectureGuide.metaDescription,
      canonical,
      ogType: 'article',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personNode,
          {
            '@type': 'TechArticle',
            headline: princeArchitectureGuide.h1,
            description: princeArchitectureGuide.metaDescription,
            author: { '@id': `${PRINCE_SITE_URL}/#person` },
            datePublished: '2026-12-23',
            dateModified: princeArchitectureGuide.updatedDate,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${PRINCE_SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Architecture Checklist', item: canonical },
            ],
          },
        ],
      },
    };
  }

  if (clean === `/compare/${princeComparisonPage.slug}`) {
    const canonical = `${PRINCE_SITE_URL}/compare/${princeComparisonPage.slug}`;
    return {
      title: princeComparisonPage.titleTag,
      description: princeComparisonPage.metaDescription,
      canonical,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [personNode],
      },
    };
  }

  if (clean.startsWith('/roles/')) {
    const slug = clean.replace('/roles/', '');
    const role = princeRolePages.find((r) => r.slug === slug);
    if (role) {
      const canonical = `${PRINCE_SITE_URL}/roles/${role.slug}`;
      return {
        title: role.titleTag,
        description: role.metaDescription,
        canonical,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            personNode,
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${PRINCE_SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: role.h1, item: canonical },
              ],
            },
          ],
        },
      };
    }
  }

  if (clean.startsWith('/work/')) {
    const slug = clean.replace('/work/', '');
    const cs = caseStudies.find((c) => c.slug === slug);
    if (cs) {
      const canonical = `${PRINCE_SITE_URL}/work/${cs.slug}`;
      return {
        title: `${cs.title.slice(0, 44)} | Prince Kumar`,
        description: cs.heroSummary.slice(0, 158),
        canonical,
        ogType: 'article',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            personNode,
            {
              '@type': 'TechArticle',
              headline: cs.title,
              description: cs.heroSummary,
              author: { '@id': `${PRINCE_SITE_URL}/#person` },
              datePublished: '2026-12-21',
              dateModified: '2026-12-23',
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${PRINCE_SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Work', item: `${PRINCE_SITE_URL}/work` },
                { '@type': 'ListItem', position: 3, name: cs.title, item: canonical },
              ],
            },
          ],
        },
      };
    }
  }

  return resolvePrinceRouteMeta('/');
}

export function applyPrinceSeo(route: string): void {
  if (typeof document === 'undefined') return;
  const meta = resolvePrinceRouteMeta(route);
  document.title = meta.title;

  const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', meta.description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', meta.canonical);
  setMeta('meta[property="og:type"]', 'property', 'og:type', meta.ogType || 'website');
  setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', princeProfile.brandName);
  setMeta('meta[name="twitter:site"]', 'name', 'twitter:site', princeProfile.brandXHandle);
  setMeta('meta[name="twitter:creator"]', 'name', 'twitter:creator', princeProfile.brandXHandle);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

  let canon = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canon) {
    canon = document.createElement('link');
    canon.setAttribute('rel', 'canonical');
    document.head.appendChild(canon);
  }
  canon.setAttribute('href', meta.canonical);

  let script = document.getElementById('prince-jsonld') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'prince-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(meta.jsonLd);
}
