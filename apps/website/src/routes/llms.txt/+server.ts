import { buildLlmsTxt } from '$lib/server/agent-resources';
import { loadHelpArticleIndex } from '$lib/server/help-index';
import { getSiteCatalog } from '$lib/server/site-pages';

export const prerender = false;

export async function GET() {
  const helpIndex = await loadHelpArticleIndex();
  const { pages } = getSiteCatalog();

  return new Response(buildLlmsTxt({ helpIndex, pages }), {
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=900' }
  });
}
