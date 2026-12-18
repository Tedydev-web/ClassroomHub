import type { RequestHandler } from './$types';
import { fetchHelpAsset, SITE_ORIGIN, type HelpServiceBinding } from '$lib/server/upstreams';

export const prerender = false;

const UPSTREAM_TIMEOUT_MS = 15000;

async function fetchHelpText(path: string, helpBinding?: HelpServiceBinding): Promise<string> {
  const response = await fetchHelpAsset(path, { signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS) }, helpBinding);
  if (!response.ok) throw new Error(`${path} returned ${response.status}`);

  return response.text();
}

function absolutizeRootLinks(content: string, basePath: '/help'): string {
  return content.replace(/\]\((\/(?!\/)[^)\s]*)\)/g, (_match, target: string) => {
    const hasBase = target === basePath || target.startsWith(`${basePath}/`);
    const resolvedPath = hasBase ? target : `${basePath}${target}`;

    return `](${SITE_ORIGIN}${resolvedPath})`;
  });
}

export const GET: RequestHandler = async ({ platform }) => {
  try {
    const helpContent = await fetchHelpText('/help/llms-full.txt', platform?.env?.HELP);
    const helpSection = absolutizeRootLinks(helpContent.trim(), '/help');
    const body = `# ClassroomHub full documentation\n\n# Help center\n\n${helpSection}\n`;

    return new Response(body, {
      headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=3600' }
    });
  } catch (error) {
    console.error('llms-full.txt error:', error);

    return new Response('Documentation is temporarily unavailable. Try again shortly.', {
      status: 502,
      headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' }
    });
  }
};
