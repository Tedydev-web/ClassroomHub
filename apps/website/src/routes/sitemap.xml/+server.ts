import { PRODUCT_ROOT_DOMAIN } from '@cio/utils/constants';

import { INDUSTRY_SLUGS } from '$lib/data/industries';
import { DEFAULT_LOCALE, LOCALES, pathInLocale } from '$lib/i18n/locale';
import { MARKETING_PAGES } from '$lib/seo/marketing-pages';

export const prerender = true;

const SITE_ORIGIN = `https://${PRODUCT_ROOT_DOMAIN}`;

function absolute(pathname: string): string {
  return new URL(pathname, SITE_ORIGIN).href;
}

function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function urlEntry(pathname: string): string {
  const alternates = [...LOCALES, 'x-default']
    .map((locale) => {
      const target = pathInLocale(pathname, locale === 'x-default' ? DEFAULT_LOCALE : (locale as 'vi' | 'en'));
      return `    <xhtml:link rel="alternate" hreflang="${locale}" href="${escapeXml(absolute(target))}"/>`;
    })
    .join('\n');

  return `  <url>\n    <loc>${escapeXml(absolute(pathname))}</loc>\n${alternates}\n  </url>`;
}

export function GET() {
  const allPaths = [...MARKETING_PAGES, ...INDUSTRY_SLUGS.map((slug) => `/industries/${slug}`)];
  const entries = allPaths.flatMap((page) => LOCALES.map((locale) => urlEntry(pathInLocale(page, locale))));

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: {
      'content-type': 'application/xml; charset=utf-8',
      'cache-control': 'public, max-age=3600'
    }
  });
}
