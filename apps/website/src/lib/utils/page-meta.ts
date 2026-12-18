import { STATIC_SITE_PAGES } from '$lib/data/site-pages';

const HOME_PATH = '/';
const SITE_NAME = 'ClassroomHub';

export function formatPageTitle(title: string): string {
  return title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
}

export function buildPageMetaTags(title: string, description: string) {
  const pageTitle = formatPageTitle(title);

  return {
    title: pageTitle,
    description,
    openGraph: { title: pageTitle, description },
    twitter: { title: pageTitle, description }
  };
}

function stripLocalePrefix(pathname: string): string {
  if (pathname === '/en') return HOME_PATH;

  if (pathname.startsWith('/en/')) return pathname.slice(3);

  return pathname;
}

export function getSitePageMetaTags(pathname: string) {
  const normalized = stripLocalePrefix(pathname);
  if (normalized === HOME_PATH) return undefined;

  const sitePage = STATIC_SITE_PAGES.find((page) => page.path === normalized);
  if (!sitePage) return undefined;

  return buildPageMetaTags(sitePage.title, sitePage.description);
}
