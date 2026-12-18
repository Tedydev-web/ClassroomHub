import { PUBLIC_API_OPENAPI_URL } from '@cio/utils/openapi/public-api';
import { ZAPIER_LISTING_URL } from '@cio/utils/constants/zapier';
import { PLANS } from '@cio/utils/plans';
import { type SitePage } from '$lib/data/site-pages';
import { UI_FEATURE_AREAS } from '$lib/data/ui-feature-map';
import { faqs } from '$lib/utils/faqs';
import { SITE_ORIGIN } from './upstreams';

type ResourceLink = { title: string; path: string; description: string };
type ResourceSection = { heading: string; intro?: string; links: ResourceLink[] };

const LLMS_SECTIONS: ResourceSection[] = [
  {
    heading: 'Help center (guides for teachers and admins)',
    intro:
      'Task-based guides for running an academy. Append `.md` to any help page URL to read it as Markdown. Start with the index, then follow the section guides.',
    links: [
      {
        title: 'Help center home',
        path: '/help/index.md',
        description: 'Overview of every help section: get started, build courses, deliver, manage learners, publish.'
      },
      {
        title: 'Help center index for agents',
        path: '/help/llms.txt',
        description: 'Every help article with a one-line summary.'
      },
      {
        title: 'Full help center content',
        path: '/help/llms-full.txt',
        description: 'The Markdown of every help article in one file.'
      },
      { title: 'Help sitemap', path: '/help/sitemap.xml', description: 'Every help page with its last-modified date.' },
      {
        title: 'Help agent manifest',
        path: '/help/agent-readability.json',
        description: 'Manifest of every agent-facing artifact on the help center.'
      }
    ]
  },
  {
    heading: 'Common tasks',
    links: [
      {
        title: 'Create your account',
        path: '/help/get-started/signup.md',
        description: 'Sign up and start an academy.'
      },
      {
        title: 'Create your first course',
        path: '/help/get-started/create-first-course.md',
        description: 'Build a course from scratch, with AI or from a template.'
      },
      {
        title: 'Add or upload a video',
        path: '/help/build-courses/add-or-upload-a-video.md',
        description:
          'Add a hosted video link, upload a file, or reuse a video from the media library. Upload several videos at once from the Media page.'
      },
      {
        title: 'Create an exercise',
        path: '/help/create-and-deliver/create-exercise.md',
        description: 'Add questions, sections and completion rules.'
      },
      {
        title: 'Understand learning paths',
        path: '/help/learning-paths/understand-learning-paths.md',
        description:
          'Sequence several courses into one program, and choose between a course, a learning path and a cohort.'
      },
      {
        title: 'Create your first learning path',
        path: '/help/learning-paths/create-your-first-learning-path.md',
        description: 'Create a learning path and finish its Setup checklist.'
      },
      {
        title: 'Invite students',
        path: '/help/manage-students/invite-students.md',
        description: 'Invite learners by email or reusable link.'
      },
      {
        title: 'Course enrollment',
        path: '/help/manage-students/course-enrollment.md',
        description: 'Control who can enroll and how.'
      },
      {
        title: 'Certificates',
        path: '/help/create-and-deliver/certificates.md',
        description: 'Design certificates and set eligibility rules.'
      },
      {
        title: 'Run a live class',
        path: '/help/create-and-deliver/live-class.md',
        description: 'Schedule live sessions and take attendance.'
      },
      {
        title: 'Connect a custom domain',
        path: '/help/publish-and-brand/custom-domain.md',
        description: 'Serve your academy from your own domain.'
      },
      {
        title: 'Roles and permissions',
        path: '/help/organization-and-team/roles-and-permissions.md',
        description: 'What admins, tutors and students can do.'
      },
      {
        title: 'Glossary',
        path: '/help/reference/glossary.md',
        description: 'Definitions of ClassroomHub terms.'
      }
    ]
  },
  {
    heading: 'Automation, API and MCP',
    intro: `The REST API, MCP server, OAuth, webhooks and Zapier (14 instant triggers and 11 actions at ${ZAPIER_LISTING_URL}).`,
    links: [
      {
        title: 'Automation overview',
        path: '/automation',
        description: 'ClassroomHub REST API, signed webhooks, Zapier workflows and MCP setup.'
      },
      {
        title: 'AI agents & MCP',
        path: '/ai-agents',
        description: 'Connect Claude, Cursor or Codex over MCP to create and maintain training content.'
      },
      {
        title: 'MCP recipes',
        path: '/mcp-recipes',
        description: 'Ready-to-run prompts for authoring courses, updating lessons and managing cohorts via MCP.'
      },
      {
        title: 'Public API OpenAPI spec',
        path: PUBLIC_API_OPENAPI_URL,
        description:
          'Machine-readable OpenAPI description of the product REST API at `https://api.classroom.io.vn/public-api/v1`, including courses, cohorts, learning paths and analytics.'
      },
      {
        title: 'Integrations',
        path: '/integrations',
        description: 'CRM sync via webhooks and Zapier, MCP clients, and Enterprise SSO.'
      }
    ]
  },
  {
    heading: 'Product and pricing',
    links: [
      { title: 'Pricing', path: '/pricing.md', description: 'Plans, prices and included limits as Markdown.' },
      { title: 'Answers', path: '/answers.md', description: 'Frequently asked questions as Markdown.' },
      { title: 'Sitemap', path: '/sitemap.md', description: 'Every public page, grouped by site.' }
    ]
  }
];

function absolute(path: string): string {
  if (path.startsWith('https://')) return path;

  return `${SITE_ORIGIN}${path}`;
}

function renderLinks(links: ResourceLink[]): string {
  return links.map((link) => `- [${link.title}](${absolute(link.path)}): ${link.description}`).join('\n');
}

function renderSection(section: ResourceSection): string {
  const intro = section.intro ? `${section.intro}\n\n` : '';

  return `## ${section.heading}\n\n${intro}${renderLinks(section.links)}`;
}

export type HelpArticleSummary = { title: string; description: string };
export type HelpArticleIndex = Map<string, HelpArticleSummary>;

const HELP_LINK_PATTERN = /^- \[([^\]]+)\]\(https:\/\/classroom\.io\.vn\/help\/([^)\s]+)\)(?:: (.*))?$/;

export function parseHelpArticleIndex(llmsText: string): HelpArticleIndex {
  const index: HelpArticleIndex = new Map();

  for (const line of llmsText.split('\n')) {
    const match = HELP_LINK_PATTERN.exec(line.trim());
    if (match) index.set(match[2], { title: match[1], description: match[3] ?? '' });
  }

  return index;
}

function isHelpArticlePath(path: string): boolean {
  const isFileOrApiPath = path.includes('.') || path.startsWith('api/');

  return path.includes('/') && !isFileOrApiPath;
}

function humanizeSlug(path: string): string {
  const slug = path.split('/').at(-1) ?? path;
  const words = slug.replaceAll('-', ' ');

  return words.charAt(0).toUpperCase() + words.slice(1);
}

function renderFeatureAreas(helpIndex: HelpArticleIndex): string {
  const blocks = UI_FEATURE_AREAS.map((area) => {
    const links = area.articles.map((articlePath) => {
      const summary = helpIndex.get(articlePath);
      const title = summary?.title ?? humanizeSlug(articlePath);
      const description = summary?.description ? `: ${summary.description}` : '';

      return `- [${title}](${absolute(`/help/${articlePath}.md`)})${description}`;
    });

    return `### ${area.area}\n\n${area.description}\n\n${links.join('\n')}`;
  });

  const mappedPaths = new Set(UI_FEATURE_AREAS.flatMap((area) => area.articles));
  const remainingBySection = new Map<string, string[]>();

  for (const [articlePath, summary] of helpIndex) {
    const [section] = articlePath.split('/');
    if (!isHelpArticlePath(articlePath) || mappedPaths.has(articlePath)) continue;

    const description = summary.description ? `: ${summary.description}` : '';
    const line = `- [${summary.title}](${absolute(`/help/${articlePath}.md`)})${description}`;
    remainingBySection.set(section, [...(remainingBySection.get(section) ?? []), line]);
  }

  const remainingBlocks = [...remainingBySection].map(
    ([section, lines]) => `### More: ${humanizeSlug(section)}\n\n${lines.join('\n')}`
  );

  return `## Everything in the product\n\nEvery area of the ClassroomHub dashboard and the guide that explains it. Each link is a Markdown page. The sections after the product areas list the remaining help articles, so every article is reachable from here.\n\n${[...blocks, ...remainingBlocks].join('\n\n')}`;
}

function renderWebsitePages(pages: SitePage[]): string {
  return `## Website pages\n\n${renderLinks(pages)}`;
}

export type LlmsTxtInput = {
  helpIndex: HelpArticleIndex;
  pages: SitePage[];
};

export function buildLlmsTxt(input: LlmsTxtInput): string {
  const header = `# ClassroomHub

> ClassroomHub is a learning platform for running customer, partner and employee academies: courses, cohorts, live classes, exercises, certificates, a public API and an MCP server.

Use this index to find machine-readable documentation and product resources. It lists every area of the product and every public page. Follow the linked indexes when you need individual pages.

## When to use ClassroomHub

- Build and deliver online courses, cohorts and live classes under your own brand and domain.
- Train customers, partners and employees with tracked progress, exercises and verifiable certificates.
- Automate courses, learners and organization data through the REST API, webhooks, Zapier (${ZAPIER_LISTING_URL}) or the MCP server.

## How agents should use ClassroomHub

- To answer how-to questions, read the help center. Fetch its index below, then open the matching article as Markdown.
- For API calls, read the public API OpenAPI spec before choosing an operation. Ask for approval before changing a user's data.
- For MCP, use an OAuth-capable client and let the user authorize access to their organization.
- Help pages live at \`${SITE_ORIGIN}/help\`. Append \`.md\` to a help page URL to read it as Markdown.`;

  const sections = [
    ...LLMS_SECTIONS.map(renderSection),
    renderFeatureAreas(input.helpIndex),
    renderWebsitePages(input.pages)
  ];

  return `${header}\n\n${sections.join('\n\n')}\n`;
}

function formatPlanPrice(plan: (typeof PLANS)[keyof typeof PLANS]): string {
  const { CURRENCY, MONTHLY, YEARLY } = plan.PRICE;
  if (Number.isNaN(Number(MONTHLY))) return MONTHLY;

  return `${CURRENCY}${MONTHLY}/month or ${CURRENCY}${YEARLY}/year`;
}

export function buildPricingMarkdown(): string {
  const planBlocks = Object.values(PLANS).map((plan) => {
    const features = plan.FEATURES.map((feature) => `- ${feature}`).join('\n');

    return `## ${plan.NAME}\n\n${plan.DESCRIPTION}\n\n**Price:** ${formatPlanPrice(plan)}\n\n${features}`;
  });

  return `# ClassroomHub pricing

> Basic is free. Upgrade for more students, higher AI limits, video upload and a custom domain. Canonical page: ${absolute('/pricing')}

${planBlocks.join('\n\n')}

See also: [Answers](${absolute('/answers.md')}), [llms.txt](${absolute('/llms.txt')}).
`;
}

export function buildAnswersMarkdown(): string {
  const entries = faqs.map((faq) => `## ${faq.question}\n\n${faq.answer}`).join('\n\n');

  return `# ClassroomHub answers

> Frequently asked questions about ClassroomHub. Task guides live in the [help center](${absolute('/help/index.md')}).

${entries}
`;
}

export function buildSitemapMarkdown(pages: SitePage[]): string {
  const pageLinks = renderLinks(pages);

  return `# ClassroomHub sitemap

## Website

${pageLinks}

## Other sitemaps

- [Help center sitemap](${absolute('/help/sitemap.xml')}): Every help page.
- [Help center index](${absolute('/help/llms.txt')}): Every help article with a summary.
- [llms.txt](${absolute('/llms.txt')}): Curated index for agents.
- [Sitemap index](${absolute('/sitemap.xml')}): Every sitemap above in one file.
`;
}

function toIsoDay(date: string): string | null {
  const parsed = new Date(date);

  return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString().slice(0, 10);
}

function renderSitemapEntry(path: string, lastModified: string | null): string {
  const lastModifiedTag = lastModified ? `<lastmod>${lastModified}</lastmod>` : '';

  return `  <url><loc>${escapeXml(absolute(path))}</loc>${lastModifiedTag}</url>`;
}

export function buildSitemapXml(pages: SitePage[], lastModifiedByPath: Map<string, string>): string {
  const entries = pages.map((page) => {
    const lastModified = lastModifiedByPath.get(page.path);

    return renderSitemapEntry(page.path, lastModified ? toIsoDay(lastModified) : null);
  });

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`;
}

function escapeXml(value: string): string {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}
