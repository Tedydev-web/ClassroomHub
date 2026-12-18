<script lang="ts">
  import { PRODUCT_URLS, SALES_EMAIL } from '@cio/utils/constants';
  import { CodeBlock, HeroSubtitle, McpServerSection, PageHeader, PageSignupCTA } from '$lib/components';
  import { t } from '$lib/i18n';
  import { Badge } from '@cio/ui/base/badge';
  import { CtaButton, MachineCard, Section, SectionHeader } from '$lib/components/ui';
  import { MachineEventWire } from '@cio/ui/custom/animation/machines';
  import { ZAPIER_LISTING_URL, ZAPIER_TEMPLATE_IDS, getZapierTemplateUrl } from '@cio/utils/constants/zapier';
  import Code2 from '@lucide/svelte/icons/code-2';

  const apiCurl = [
    '<span class="text-slate-500"># Enroll a learner in a course</span>',
    `<span class="text-pink-400">curl</span> <span class="text-emerald-300">"${PRODUCT_URLS.api}/public-api/v1/courses/{courseId}/enrollments"</span> \\`,
    '  <span class="text-sky-300">-H</span> <span class="text-emerald-300">"Authorization: Bearer $CIO_API_KEY"</span> \\',
    '  <span class="text-sky-300">-H</span> <span class="text-emerald-300">"Content-Type: application/json"</span> \\',
    '  <span class="text-sky-300">-d</span> <span class="text-emerald-300">\'{ "email": "learner@acme.com" }\'</span>'
  ];

  const webhookSample = [
    '<span class="text-slate-500">// POST https://yourapp.com/webhooks/cio</span>',
    '<span class="text-slate-500">{</span>',
    '  <span class="text-sky-300">"id"</span><span class="text-slate-500">:</span> <span class="text-emerald-300">"evt_01J…"</span><span class="text-slate-500">,</span>',
    '  <span class="text-sky-300">"type"</span><span class="text-slate-500">:</span> <span class="text-emerald-300">"course.certificate.issued"</span><span class="text-slate-500">,</span>',
    '  <span class="text-sky-300">"organization"</span><span class="text-slate-500">: {</span> <span class="text-sky-300">"id"</span><span class="text-slate-500">:</span> <span class="text-emerald-300">"org_acme"</span> <span class="text-slate-500">},</span>',
    '  <span class="text-sky-300">"data"</span><span class="text-slate-500">: {</span>',
    '    <span class="text-sky-300">"courseId"</span><span class="text-slate-500">:</span> <span class="text-emerald-300">"crs_…"</span><span class="text-slate-500">,</span>',
    '    <span class="text-sky-300">"profileId"</span><span class="text-slate-500">:</span> <span class="text-emerald-300">"usr_…"</span><span class="text-slate-500">,</span>',
    '    <span class="text-sky-300">"certificate"</span><span class="text-slate-500">: {</span> <span class="text-sky-300">"verifyCode"</span><span class="text-slate-500">:</span> <span class="text-emerald-300">"7X9A-2B4Q"</span> <span class="text-slate-500">}</span>',
    '  <span class="text-slate-500">},</span>',
    '  <span class="text-sky-300">"createdAt"</span><span class="text-slate-500">:</span> <span class="text-emerald-300">"2026-10-13T12:15:30Z"</span>',
    '<span class="text-slate-500">}</span>'
  ];

  const events = [
    'organization.member.added',
    'course.member.added',
    'course.completed',
    'lesson.completion.updated',
    'course.submission.created',
    'course.submission.status_changed',
    'course.certificate.issued',
    'compliance.record.status_changed',
    'course.published',
    'course.unpublished'
  ];
</script>

<section class="bg-white">
  <PageHeader className="px-6 md:px-10">
    <div class="max-w-content mx-auto grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
      <div>
        <Badge variant="outline" class="mb-6 gap-2! bg-white px-3.5! py-1.5!">
          <Code2 size={14} class="text-blue-700" />
          {$t('dev.badge')}
        </Badge>
        <h1 class="text-title font-medium text-balance text-gray-950 lg:text-[64px]">
          {$t('dev.heading_lead')}
          <em class="text-blue-700 not-italic">{$t('dev.heading_accent')}</em>
        </h1>
        <HeroSubtitle>
          {$t('dev.subhead')}
        </HeroSubtitle>
        <div class="mt-9 flex flex-wrap items-center gap-3">
          <CtaButton href="mailto:{SALES_EMAIL}?subject=ClassroomHub API access">{$t('dev.request_access')}</CtaButton>
          <CtaButton href="/pricing" variant="secondary">{$t('dev.see_pricing')}</CtaButton>
        </div>
      </div>

      <MachineCard>
        <MachineEventWire class="h-64 w-full md:h-80" label={$t('automation.machine_label')} />
      </MachineCard>
    </div>
  </PageHeader>

  <Section innerClass="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
    <div>
      <SectionHeader
        align="left"
        size="h3"
        eyebrow="REST API"
        eyebrowClass="text-blue-700"
        titleClass=""
        ledeClass="text-gray-500"
        lede={$t('dev.api_body')}
      >
        {#snippet title()}{$t('dev.api_heading')}{/snippet}
      </SectionHeader>

      <ul class="mt-8 space-y-3 text-[15px] text-gray-700">
        <li class="flex items-start gap-2">
          <span class="text-blue-700">→</span>
          {$t('dev.api_point_objects')}
        </li>
        <li class="flex items-start gap-2">
          <span class="text-blue-700">→</span>
          {$t('dev.api_point_keys')}
        </li>
        <li class="flex items-start gap-2">
          <span class="text-blue-700">→</span>
          {$t('dev.api_point_pagination')}
        </li>
        <li class="flex items-start gap-2">
          <span class="text-blue-700">→</span>
          {$t('dev.api_point_versioning')}
        </li>
      </ul>
    </div>
    <CodeBlock
      fileName="enrol-a-learner.sh"
      lang="bash"
      codeLines={apiCurl}
      statusBar="POST · application/json · authenticated"
    />
  </Section>

  <Section class="bg-gray-50" innerClass="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
    <CodeBlock
      fileName="webhook-payload.json"
      lang="JSON"
      codeLines={webhookSample}
      statusBar="signed with HMAC-SHA256 · 6 attempts with backoff"
    />
    <div>
      <SectionHeader
        align="left"
        size="h3"
        eyebrow="Webhooks"
        eyebrowClass="text-blue-700"
        titleClass=""
        ledeClass="text-gray-500"
        lede={$t('dev.webhooks_body')}
      >
        {#snippet title()}{$t('dev.webhooks_heading')}{/snippet}
      </SectionHeader>

      <div class="mt-8 flex flex-wrap gap-2">
        {#each events as event}
          <span class="rounded-full border border-gray-200 bg-white px-3 py-1 font-mono text-xs text-blue-700">
            {event}
          </span>
        {/each}
      </div>
    </div>
  </Section>

  <McpServerSection />

  <Section class="bg-gray-50" innerClass="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
    <div>
      <SectionHeader
        align="left"
        size="h3"
        eyebrow="Zapier"
        eyebrowClass="text-blue-700"
        titleClass=""
        ledeClass="text-gray-500"
        lede="Connect ClassroomHub to HubSpot, Slack, Google Drive, and thousands more without code. Triggers fire when enrollments, completions, certificates, and submissions happen. Actions enroll, update, or remove students."
      >
        {#snippet title()}No-code automations on the same API.{/snippet}
      </SectionHeader>

      <ul class="mt-8 space-y-3 text-[15px] text-gray-700">
        <li class="flex items-start gap-2">
          <span class="text-blue-700">→</span> HubSpot deal won → enroll the buyer in onboarding
        </li>
        <li class="flex items-start gap-2">
          <span class="text-blue-700">→</span> Certificate issued → upload the PDF to Drive
        </li>
        <li class="flex items-start gap-2">
          <span class="text-blue-700">→</span> Exercise submitted → notify the tutor in Slack
        </li>
        <li class="flex items-start gap-2">
          <span class="text-blue-700">→</span> Available on Early Adopter and Enterprise (ClassroomHub Cloud)
        </li>
      </ul>

      <div class="mt-9 flex flex-wrap items-center gap-3">
        <CtaButton href={ZAPIER_LISTING_URL} target="_blank" rel="noopener noreferrer">Connect on Zapier</CtaButton>
        <CtaButton
          href="https://classroom.io.vn/help/integrations-and-automation/zapier-triggers-and-actions"
          variant="secondary">See triggers and actions →</CtaButton
        >
      </div>
    </div>

    <div class="rounded-xl border border-gray-200 bg-white p-6 md:p-8">
      <p class="text-label font-mono text-gray-500 uppercase">Zaps</p>
      <ul class="mt-5 space-y-4 text-[15px] text-gray-700">
        <li class="flex items-start gap-3">
          <span
            class="flex h-6 min-w-9 shrink-0 items-center justify-center rounded-xs bg-blue-50 px-1.5 font-mono text-[10px] font-medium text-blue-700"
            >WHEN</span
          >
          <a
            class="text-blue-700 hover:underline"
            href={getZapierTemplateUrl(ZAPIER_TEMPLATE_IDS.hubspot_deal_stage_enroll)}
            target="_blank"
            rel="noopener noreferrer">HubSpot deal won → Enroll Student in Course</a
          >
        </li>
        <li class="flex items-start gap-3">
          <span
            class="flex h-6 min-w-9 shrink-0 items-center justify-center rounded-xs bg-blue-50 px-1.5 font-mono text-[10px] font-medium text-blue-700"
            >WHEN</span
          >
          <a
            class="text-blue-700 hover:underline"
            href={getZapierTemplateUrl(ZAPIER_TEMPLATE_IDS.drive_certificate_upload)}
            target="_blank"
            rel="noopener noreferrer">New Certificate → Upload to Google Drive</a
          >
        </li>
        <li class="flex items-start gap-3">
          <span
            class="flex h-6 min-w-9 shrink-0 items-center justify-center rounded-xs bg-blue-50 px-1.5 font-mono text-[10px] font-medium text-blue-700"
            >WHEN</span
          >
          <a
            class="text-blue-700 hover:underline"
            href={getZapierTemplateUrl(ZAPIER_TEMPLATE_IDS.slack_submission_dm)}
            target="_blank"
            rel="noopener noreferrer">New Exercise Submission → Notify tutor in Slack</a
          >
        </li>
      </ul>
    </div>
  </Section>

  <Section innerClass="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
    <div>
      <SectionHeader
        align="left"
        size="h3"
        eyebrow={$t('dev.stack_eyebrow')}
        eyebrowClass="text-blue-700"
        titleClass=""
        ledeClass="text-gray-500"
        lede={$t('dev.stack_body')}
      >
        {#snippet title()}{$t('dev.stack_heading')}{/snippet}
      </SectionHeader>
    </div>

    <div class="rounded-xl border border-gray-200 bg-gray-50 p-6 md:p-8">
      <p class="text-label font-mono text-gray-500 uppercase">{$t('dev.stack_label')}</p>
      <ul class="mt-5 space-y-4 text-[15px] text-gray-700">
        <li class="flex items-start gap-3">
          <span
            class="flex h-6 min-w-9 shrink-0 items-center justify-center rounded-xs bg-blue-50 px-1.5 font-mono text-[10px] font-medium text-blue-700"
            >API</span
          >
          {$t('dev.stack_api')}
        </li>
        <li class="flex items-start gap-3">
          <span
            class="flex h-6 min-w-9 shrink-0 items-center justify-center rounded-xs bg-blue-50 px-1.5 font-mono text-[10px] font-medium text-blue-700"
            >UI</span
          >
          {$t('dev.stack_ui')}
        </li>
        <li class="flex items-start gap-3">
          <span
            class="flex h-6 min-w-9 shrink-0 items-center justify-center rounded-xs bg-blue-50 px-1.5 font-mono text-[10px] font-medium text-blue-700"
            >AI</span
          >
          {$t('dev.stack_ai')}
        </li>
        <li class="flex items-start gap-3">
          <span
            class="flex h-6 min-w-9 shrink-0 items-center justify-center rounded-xs bg-blue-50 px-1.5 font-mono text-[10px] font-medium text-blue-700"
            >MCP</span
          >
          {$t('dev.stack_mcp')} <span class="font-mono text-xs">mcp.classroom.io.vn</span>
        </li>
      </ul>
    </div>
  </Section>

  <PageSignupCTA header={$t('dev.cta_header')} subText={$t('dev.cta_subtext')} btnLabel={$t('dev.request_access')} />
</section>
