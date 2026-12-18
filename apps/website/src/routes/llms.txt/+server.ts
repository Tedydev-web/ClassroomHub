import type { RequestHandler } from './$types';
import { buildLlmsTxt } from '$lib/server/agent-resources';
import { loadHelpArticleIndex } from '$lib/server/help-index';
import { getSiteCatalog } from '$lib/server/site-pages';

export const prerender = false;

export const GET: RequestHandler = async ({ platform }) => {
  const helpIndex = await loadHelpArticleIndex(platform?.env?.HELP);
  const { pages } = getSiteCatalog();

  return new Response(buildLlmsTxt({ helpIndex, pages }), {
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=900' }
  });
};
