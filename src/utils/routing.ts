import { caseStudies } from '../data/princePortfolioData';
import { princeArticles } from '../data/princeArticlesData';
import {
  princeArchitectureGuide,
  princeComparisonPage,
  princeRolePages,
  princeServicePages,
} from '../data/seoServicesData';

export function getBasePrefix(): string {
  const base = import.meta.env.BASE_URL || '/';
  return base === '/' ? '' : base.replace(/\/+$/, '');
}

export function withBase(route: string): string {
  const clean = route.startsWith('/') ? route : `/${route}`;
  const prefix = getBasePrefix();
  if (!prefix) return clean;
  return clean === '/' ? `${prefix}/` : `${prefix}${clean}`;
}

export function normalizeRouteTarget(target: string): string {
  if (target.startsWith('#')) {
    const clean = target.replace(/^#\/?/, '').split('/')[0].trim().toLowerCase();
    if (!clean || clean === 'home') return '/';
    if (['about', 'work', 'contact', 'resume', 'services', 'blog', 'privacy', 'terms'].includes(clean)) return `/${clean}`;
    if (caseStudies.some((c) => c.slug === clean)) return `/work/${clean}`;
    return '/';
  }

  let path = target.split('?')[0].split('#')[0] || '/';
  const prefix = getBasePrefix();
  if (prefix && path.startsWith(prefix)) {
    path = path.slice(prefix.length) || '/';
  }
  path = path === '/' ? '/' : path.replace(/\/+$/, '');

  const seg = path.replace(/^\/+/, '').toLowerCase();
  if (!seg || seg === 'home') return '/';
  if (['about', 'work', 'contact', 'resume', 'services', 'blog', 'privacy', 'terms'].includes(seg)) return `/${seg}`;
  if (caseStudies.some((c) => c.slug === seg)) return `/work/${seg}`;
  if (path.startsWith('/work/')) {
    const slug = path.slice('/work/'.length).toLowerCase();
    if (caseStudies.some((c) => c.slug === slug)) return `/work/${slug}`;
  }
  if (path.startsWith('/services/')) {
    const slug = path.slice('/services/'.length).toLowerCase();
    if (princeServicePages.some((s) => s.slug === slug)) return `/services/${slug}`;
  }
  if (path === `/guides/${princeArchitectureGuide.slug}`) return path;
  if (path === `/compare/${princeComparisonPage.slug}`) return path;
  if (path.startsWith('/roles/')) {
    const slug = path.slice('/roles/'.length).toLowerCase();
    if (princeRolePages.some((r) => r.slug === slug)) return `/roles/${slug}`;
  }
  if (path === '/tools/ai-mvp-roi-estimator') return path;
  if (path.startsWith('/blog/')) {
    const slug = path.slice('/blog/'.length).toLowerCase();
    if (princeArticles.some((a) => a.slug === slug)) return `/blog/${slug}`;
  }

  return '/';
}
