const STYLES = '/home/styles.css';
const SECTIONS = '/home/sections.css';
const INDUSTRY = '/home/industry.css';
const KIT = '/home/kit.css';
const ABOUT = '/home/about.css';
const AI_AGENTS = '/home/ai-agents.css';
const BRANDED_ACADEMIES = '/home/branded-academies.css';
const CUSTOMERS = '/home/customers.css';

export const PAGE_STYLESHEETS = [STYLES, SECTIONS, INDUSTRY, KIT, ABOUT, AI_AGENTS, BRANDED_ACADEMIES, CUSTOMERS];

const KIT_PAGE = [STYLES, SECTIONS, KIT];
const CUSTOMER_PAGE = [STYLES, CUSTOMERS];

const STYLESHEETS_BY_ROUTE: Record<string, string[]> = {
  '/[[lang=lang]]': [STYLES],
  '/[[lang=lang]]/about': [STYLES, SECTIONS, ABOUT],
  '/[[lang=lang]]/ai-agents': [STYLES, SECTIONS, AI_AGENTS],
  '/[[lang=lang]]/analytics': KIT_PAGE,
  '/[[lang=lang]]/branded-academies': [STYLES, SECTIONS, BRANDED_ACADEMIES],
  '/[[lang=lang]]/customers': CUSTOMER_PAGE,
  '/[[lang=lang]]/industries/[slug]': [STYLES, SECTIONS, INDUSTRY, KIT],
  '/[[lang=lang]]/integrations': KIT_PAGE,
  '/[[lang=lang]]/plugins': KIT_PAGE,
  '/[[lang=lang]]/(marketing)/certification-programs': KIT_PAGE,
  '/[[lang=lang]]/(marketing)/cohort-training': KIT_PAGE,
  '/[[lang=lang]]/(marketing)/customer-education': KIT_PAGE,
  '/[[lang=lang]]/(marketing)/partner-training': KIT_PAGE
};

export function getPageStylesheets(routeId: string | null | undefined): string[] {
  if (!routeId) return [];

  return STYLESHEETS_BY_ROUTE[routeId] ?? [];
}
