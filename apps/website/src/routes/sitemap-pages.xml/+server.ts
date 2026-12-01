import { buildSitemapXml } from '$lib/server/agent-resources';
import { getSiteCatalog } from '$lib/server/site-pages';

export const prerender = false;

export function GET() {
  const { pages, lastModifiedByPath } = getSiteCatalog();

  return new Response(buildSitemapXml(pages, lastModifiedByPath), {
    headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=900' }
  });
}
