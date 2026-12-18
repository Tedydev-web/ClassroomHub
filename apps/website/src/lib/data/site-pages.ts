export type SitePage = { path: string; title: string; description: string };

export const STATIC_SITE_PAGES: SitePage[] = [
  {
    path: '/',
    title: 'ClassroomHub home',
    description:
      'ClassroomHub is an AI-native learning platform for customer, partner, and team training on your own domain.'
  },
  {
    path: '/about',
    title: 'About ClassroomHub',
    description:
      'Why ClassroomHub exists: build structured, measurable training programs without fighting spreadsheets or legacy LMS tools.'
  },
  {
    path: '/ai-agents',
    title: 'AI agents and MCP server for training',
    description:
      'Connect Claude, Cursor, Codex, or any MCP client to author courses, monitor cohorts, and assist learners automatically.'
  },
  {
    path: '/analytics',
    title: 'Training analytics for courses and cohorts',
    description:
      'Track enrollment funnel, learner drop-off, quiz difficulty, and compliance status across every course and cohort.'
  },
  {
    path: '/automation',
    title: 'LMS API, Webhooks, Zapier, and MCP server',
    description:
      'Automate course authoring and learner provisioning with the ClassroomHub REST API, webhooks, Zapier, and MCP server.'
  },
  {
    path: '/branded-academies',
    title: 'Branded academy with your logo and domain',
    description:
      'Run a branded academy under your custom domain with custom colors, email notifications, and bespoke sign-in screens.'
  },
  {
    path: '/certification-programs',
    title: 'Certification software that turns training into credentials',
    description:
      'Deliver graded exams with pass marks and issue verifiable certificates featuring expiry tracking and renewals.'
  },
  {
    path: '/cohort-training',
    title: 'Cohort-based training platform with goals and live classes',
    description:
      'Run structured cohort programs with milestones, live class scheduling, attendance tracking, and shared discussion feeds.'
  },
  {
    path: '/compliance-training',
    title: 'Compliance training',
    description:
      'Turn policies and SOPs into certified training with renewals, grace periods, and audit-ready completion records.'
  },
  {
    path: '/customer-academy-roi-calculator',
    title: 'Customer academy ROI calculator',
    description:
      'Estimate what a customer academy could save in support tickets from your ticket volume, cost per ticket, and academy cost.'
  },
  {
    path: '/customer-education',
    title: 'Customer academy for onboarding and product adoption',
    description:
      'Launch a branded customer academy for onboarding, product adoption, admin enablement, and certification on your own domain.'
  },
  {
    path: '/customer-education/vs-help-docs',
    title: 'Customer academy vs help docs (Intercom, Zendesk, Confluence)',
    description:
      'Why a customer academy complements and outperforms help docs for onboarding and certification across Intercom, Zendesk, and Confluence.'
  },
  {
    path: '/customers',
    title: 'Training use cases and impact',
    description:
      'See how product teams, consulting firms, and training organizations scale onboarding and certification on ClassroomHub.'
  },
  {
    path: '/docs-vs-company-academy',
    title: 'Docs vs company academy',
    description:
      'When a company needs documentation, when it needs an academy, and how both work together for onboarding and enablement.'
  },
  {
    path: '/industries/education',
    title: 'LMS for schools and educators',
    description:
      'Run cohorts, set assignments, grade exams, and issue verifiable certificates on an academy branded for your school.'
  },
  {
    path: '/industries/financial-services',
    title: 'Financial services compliance training',
    description:
      'Deliver mandatory financial compliance courses with renewal schedules, SSO controls, and exportable audit records.'
  },
  {
    path: '/industries/healthcare',
    title: 'Healthcare staff training that fits shifts',
    description:
      'Deliver concise clinical training lessons, skill checkoffs, and annual compliance tracking for healthcare teams.'
  },
  {
    path: '/industries/it-services',
    title: 'Client and engineer training for IT services',
    description: 'Onboard client teams in dedicated cohorts and certify engineers in one branded ClassroomHub academy.'
  },
  {
    path: '/industries/manufacturing',
    title: 'Manufacturing safety training for every shift',
    description:
      'Run bilingual safety courses with photo/video skill checks and track compliance across plants and shifts.'
  },
  {
    path: '/industries/public-sector',
    title: 'Public sector compliance training with audit records',
    description: 'Roll out required policy training across departments with SSO and filterable compliance reports.'
  },
  {
    path: '/industries/retail',
    title: 'Retail staff training for week-one readiness',
    description: 'Deliver concise store and product lessons with manager progress visibility and automated reminders.'
  },
  {
    path: '/industries/software',
    title: 'SaaS customer training and product onboarding',
    description:
      'Turn product guides into guided onboarding courses and verifiable user certifications inside your brand.'
  },
  {
    path: '/integrations',
    title: 'LMS integrations that sync training to your stack',
    description:
      'Sync completions and enrollments with webhooks and Zapier, connect MCP AI tools, and enforce SSO on Enterprise.'
  },
  {
    path: '/mcp-recipes',
    title: 'MCP recipes for ClassroomHub | Build courses with your agent',
    description:
      'Ready-to-run prompts for the ClassroomHub MCP server: generate courses, refresh content, tag launches, and manage cohorts.'
  },
  {
    path: '/partner-training',
    title: 'Partner training platform to certify resellers before they sell',
    description:
      'Train and certify resellers, agencies, and implementation partners before they sell, with clear partner readiness tracking.'
  },
  {
    path: '/plugins',
    title: 'Plugins and add-ons to extend your academy',
    description:
      'Extend your ClassroomHub academy with custom widgets, embeds, and integrations tailored to your workflow.'
  },
  {
    path: '/pricing',
    title: 'Pricing',
    description:
      'Basic is free to start. Upgrade for higher student limits, AI credits, custom domains, or enterprise controls.'
  },
  {
    path: '/public-courses',
    title: 'Public courses',
    description:
      'Publish open courses on your own branded page, with built-in quizzes, lesson callouts, and optional custom domains.'
  },
  {
    path: '/teach',
    title: 'Teach on ClassroomHub',
    description: 'Make side income teaching what you love: launch your own course and academy on ClassroomHub.'
  }
];

export const NON_INDEXED_ROUTES: string[] = [];
