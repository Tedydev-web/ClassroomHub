import { error } from '@sveltejs/kit';
import { getIndustry, INDUSTRY_SLUGS } from '$lib/data/industries';
import { buildPageMetaTags } from '$lib/utils/page-meta';

export const prerender = true;

export function entries() {
  return INDUSTRY_SLUGS.flatMap((slug) => [{ slug }, { lang: 'en', slug }]);
}

export function load({ params }) {
  const activeLocale = params.lang === 'en' ? 'en' : 'vi';
  const industry = getIndustry(params.slug, activeLocale);

  if (!industry) {
    error(404, `Industry not found: ${params.slug}`);
  }

  const pageMetaTags = buildPageMetaTags(industry.metaTitle, industry.meta);

  return {
    industry,
    pageMetaTags
  };
}
