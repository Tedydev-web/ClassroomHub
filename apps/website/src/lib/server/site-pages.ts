import type { SitePage } from '$lib/data/site-pages';
import { STATIC_SITE_PAGES } from '$lib/data/site-pages';

export type SiteCatalog = {
  pages: SitePage[];
  lastModifiedByPath: Map<string, string>;
};

export function getSiteCatalog(): SiteCatalog {
  return { pages: [...STATIC_SITE_PAGES], lastModifiedByPath: new Map<string, string>() };
}
