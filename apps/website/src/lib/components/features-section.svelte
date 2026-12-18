<script lang="ts">
  import { BlurFade } from '@cio/ui/custom/animation/blurfade';
  import { t } from '$lib/i18n';
  import Lock from '@lucide/svelte/icons/lock';
  import { onDestroy } from 'svelte';
  import NotchCard from './ui/notch-card.svelte';
  import Section from './ui/section.svelte';
  import SectionHeader from './ui/section-header.svelte';

  const ROTATION_INTERVAL_MS = 3000;
  let selectedTheme = $state('blue');
  let intervalId = $state<NodeJS.Timeout | null>(null);

  const themes = [
    { id: 'blue', color: '#1d4ee2', bgClass: 'bg-blue-700/20', activeBorder: 'border-[#1d4ee2]' },
    { id: 'rose', color: '#be1241', bgClass: 'bg-red-600/20', activeBorder: 'border-[#be1241]' },
    { id: 'green', color: '#0c891b', bgClass: 'bg-green-600/20', activeBorder: 'border-[#0c891b]' },
    { id: 'orange', color: '#cc4902', bgClass: 'bg-orange-600/20', activeBorder: 'border-[#cc4902]' },
    { id: 'purple', color: '#9333ea', bgClass: 'bg-purple-600/20', activeBorder: 'border-purple-600' }
  ];

  function startRotation() {
    if (intervalId) return;

    intervalId = setInterval(() => {
      const currentIndex = themes.findIndex((theme) => theme.id === selectedTheme);
      const nextIndex = (currentIndex + 1) % themes.length;
      selectedTheme = themes[nextIndex].id;
    }, ROTATION_INTERVAL_MS);
  }

  function stopRotation() {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  function selectTheme(themeId: string) {
    selectedTheme = themeId;
    stopRotation();
  }

  startRotation();

  onDestroy(() => {
    stopRotation();
  });

  const selectedThemeBg = $derived(themes.find((theme) => theme.id === selectedTheme)?.bgClass);
</script>

<Section class="bg-[#f5f4f0]">
  <BlurFade once>
    <SectionHeader lede={$t('features.subhead')} ledeClass="text-gray-500">
      {#snippet title()}
        {$t('features.heading_lead')}<br />{$t('features.heading_accent')}
      {/snippet}
    </SectionHeader>
  </BlurFade>

  <div class="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
    <BlurFade delay={0.05} once class="h-full">
      <NotchCard class="h-full transition-colors duration-500 {selectedThemeBg}" notchClass="bg-[#f5f4f0]">
        <h3 class="text-card-title font-medium text-gray-950">{$t('features.theme.title')}</h3>
        <p class="mt-2 max-w-[420px] text-[15px] leading-relaxed text-gray-500">
          {$t('features.theme.description')}
        </p>

        <div class="mt-8 flex flex-1 flex-col justify-end">
          <div class="flex flex-wrap items-center gap-2.5">
            {#each themes as theme (theme.id)}
              <button
                type="button"
                class="flex size-8 cursor-pointer items-center justify-center rounded-full border-2 bg-white transition-all {selectedTheme ===
                theme.id
                  ? theme.activeBorder
                  : 'border-transparent'}"
                aria-label="{theme.id} theme"
                onclick={() => selectTheme(theme.id)}
              >
                <span class="size-5 rounded-full" style="background-color: {theme.color}"></span>
              </button>
            {/each}
            <div
              class="flex h-9 w-9 items-center justify-center rounded-full border-2 border-dashed border-gray-400 text-gray-500"
              aria-label="Custom hex"
            >
              +
            </div>
          </div>
        </div>
      </NotchCard>
    </BlurFade>

    <BlurFade delay={0.1} once class="h-full">
      <NotchCard class="h-full bg-[#ecebe6]" notchClass="bg-[#f5f4f0]">
        <h3 class="text-card-title font-medium text-gray-950">{$t('features.domain.title')}</h3>
        <p class="mt-2 max-w-[420px] text-[15px] leading-relaxed text-gray-500">
          {$t('features.domain.description')}
        </p>

        <div class="mt-8 flex flex-1 flex-col justify-end">
          <div class="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div class="flex items-center gap-2 border-b border-gray-100 bg-white px-3 py-2.5">
              <div class="h-2 w-2 rounded-full bg-red-400"></div>
              <div class="h-2 w-2 rounded-full bg-yellow-400"></div>
              <div class="h-2 w-2 rounded-full bg-green-500"></div>
              <div
                class="ml-2 flex flex-1 items-center gap-1.5 rounded-md bg-gray-50 px-2.5 py-1 text-[11px] text-gray-600"
              >
                <Lock size={10} class="text-green-600" />
                <span class="font-mono">learn.acme.com</span>
              </div>
            </div>
            <div class="grid grid-cols-3 gap-1.5 p-3">
              <div class="h-12 rounded-md bg-gradient-to-br from-blue-200 to-blue-400"></div>
              <div class="h-12 rounded-md bg-gradient-to-br from-indigo-200 to-blue-500"></div>
              <div class="h-12 rounded-md bg-gradient-to-br from-sky-200 to-cyan-400"></div>
            </div>
          </div>
        </div>
      </NotchCard>
    </BlurFade>

    <BlurFade delay={0.15} once class="h-full">
      <NotchCard class="h-full bg-[#ecebe6]" notchClass="bg-[#f5f4f0]">
        <h3 class="text-card-title font-medium text-gray-950">{$t('features.embed.title')}</h3>
        <p class="mt-2 max-w-[420px] text-[15px] leading-relaxed text-gray-500">
          {$t('features.embed.description')}
        </p>

        <div class="mt-8 flex flex-1 flex-col justify-end">
          <div
            class="overflow-hidden rounded-xl border border-gray-800/90 bg-gray-950 p-4 font-mono text-[11px] leading-relaxed text-gray-300"
          >
            <p class="text-gray-500">&lt;!-- in your help center --&gt;</p>
            <p class="mt-1.5">
              <span class="text-pink-400">&lt;div</span>
              <span class="text-sky-300"> data-cio-widget</span>=<span class="text-emerald-300">"course-widget"</span>
              <span class="text-sky-300">data-widget-key</span>=<span class="text-emerald-300">"wgt_…"</span><span
                class="text-pink-400">&gt;&lt;/div&gt;</span
              >
            </p>
            <p class="mt-1.5">
              <span class="text-pink-400">&lt;script</span>
              <span class="text-sky-300"> async type</span>=<span class="text-emerald-300">"module"</span>
              <span class="text-sky-300"> src</span>=<span class="text-emerald-300"
                >"https://embed.classroom.io.vn/course-widget"</span
              ><span class="text-pink-400">&gt;&lt;/script&gt;</span>
            </p>
          </div>
        </div>
      </NotchCard>
    </BlurFade>

    <!-- Integration surface -->
    <BlurFade delay={0.2} once class="h-full">
      <NotchCard class="h-full bg-[#ecebe6]" notchClass="bg-[#f5f4f0]">
        <h3 class="text-card-title font-medium text-gray-950">{$t('features.stack.title')}</h3>
        <p class="mt-2 max-w-[420px] text-[15px] leading-relaxed text-gray-500">
          {$t('features.stack.description')}
        </p>

        <div class="mt-8 flex flex-1 flex-col justify-end">
          <div class="space-y-1.5">
            <div
              class="flex items-center gap-2 rounded-md bg-white/70 px-3 py-2 text-[11px] font-medium text-gray-700 ring-1 ring-gray-200"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
              <span class="font-mono">REST API</span>
              <span class="ml-auto text-gray-400">Typed · versioned</span>
            </div>
            <div
              class="flex items-center gap-2 rounded-md bg-white/70 px-3 py-2 text-[11px] font-medium text-gray-700 ring-1 ring-gray-200"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-blue-500"></span>
              <span class="font-mono">Webhooks</span>
              <span class="ml-auto text-gray-400">Signed · retried</span>
            </div>
            <div
              class="flex items-center gap-2 rounded-md bg-white/70 px-3 py-2 text-[11px] font-medium text-gray-700 ring-1 ring-gray-200"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-fuchsia-500"></span>
              <span class="font-mono">MCP server</span>
              <span class="ml-auto text-gray-400">For your agents</span>
            </div>
            <div
              class="flex items-center gap-2 rounded-md bg-white/70 px-3 py-2 text-[11px] font-medium text-gray-700 ring-1 ring-gray-200"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-amber-500"></span>
              <span class="font-mono">SSO</span>
              <span class="ml-auto text-gray-400">OIDC SSO</span>
            </div>
          </div>
        </div>
      </NotchCard>
    </BlurFade>
  </div>
</Section>
