import type { SitePage } from '$lib/data/site-pages';
import { STATIC_SITE_PAGES } from '$lib/data/site-pages';
import { getAlternative, SLUGS } from '$lib/features/alternatives/content';

export type SiteCatalog = {
  pages: SitePage[];
  lastModifiedByPath: Map<string, string>;
};

export function getSiteCatalog(): SiteCatalog {
  const alternatives = SLUGS.map((slug): SitePage => {
    const { page } = getAlternative(slug)!;

    return { path: `/alternatives/${slug}`, title: page.seo.title, description: page.seo.meta };
  });

  return { pages: [...STATIC_SITE_PAGES, ...alternatives], lastModifiedByPath: new Map<string, string>() };
}
