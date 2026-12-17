<script lang="ts">
  import { page } from '$app/state';
  import { PRODUCT_URLS, SALES_EMAIL } from '@cio/utils/constants';
  import { DEFAULT_LOCALE, LOCALE_COOKIE, pathInLocale, t, type Locale } from '$lib/i18n';
  import { cn } from '@cio/ui/tools';
  import { Button } from '@cio/ui/base/button';
  import AppWindow from '@lucide/svelte/icons/app-window';
  import Award from '@lucide/svelte/icons/award';
  import Banknote from '@lucide/svelte/icons/banknote';
  import BookOpen from '@lucide/svelte/icons/book-open';
  import Braces from '@lucide/svelte/icons/braces';
  import ChartNoAxesCombined from '@lucide/svelte/icons/chart-no-axes-combined';
  import CircleQuestionMark from '@lucide/svelte/icons/circle-question-mark';
  import Factory from '@lucide/svelte/icons/factory';
  import GraduationCap from '@lucide/svelte/icons/graduation-cap';
  import Handshake from '@lucide/svelte/icons/handshake';
  import HeartPulse from '@lucide/svelte/icons/heart-pulse';
  import Landmark from '@lucide/svelte/icons/landmark';
  import LayoutTemplate from '@lucide/svelte/icons/layout-template';
  import PlugZap from '@lucide/svelte/icons/plug-zap';
  import Puzzle from '@lucide/svelte/icons/puzzle';
  import Quote from '@lucide/svelte/icons/quote';
  import Server from '@lucide/svelte/icons/server';
  import ShieldCheck from '@lucide/svelte/icons/shield-check';
  import Sparkles from '@lucide/svelte/icons/sparkles';
  import Store from '@lucide/svelte/icons/store';
  import UsersRound from '@lucide/svelte/icons/users-round';
  import { onMount } from 'svelte';
  import type { Component } from 'svelte';
  import { cubicOut } from 'svelte/easing';
  import { fly } from 'svelte/transition';

  type NavItem = {
    key: string;
    title: string;
    icon: Component;
    href: string;
    hash?: string;
    description?: string;
    external?: boolean;
  };

  type NavColumn = {
    heading?: string;
    variant?: 'list' | 'chips';
    items: NavItem[];
  };

  type MobileRow =
    | { key: string; kind: 'link'; label: string; href: string; hash?: string }
    | { key: string; kind: 'accordion'; label: string; columns: NavColumn[] };

  let locale = $derived((page.data.locale ?? DEFAULT_LOCALE) as Locale);
  let activeLink = $derived(page.url.pathname);

  function localHref(path: string): string {
    return path.startsWith('http') || path.startsWith('mailto:') ? path : pathInLocale(path, locale);
  }

  function remember(target: Locale) {
    document.cookie = `${LOCALE_COOKIE}=${target}; path=/; max-age=31536000; samesite=lax`;
  }

  const productItems: NavItem[] = $derived([
    {
      key: 'agents',
      title: $t('nav.product_menu.agents.title'),
      icon: Sparkles,
      description: $t('nav.product_menu.agents.desc'),
      href: '/ai-agents'
    },
    {
      key: 'academy',
      title: $t('nav.product_menu.academy.title'),
      icon: LayoutTemplate,
      description: $t('nav.product_menu.academy.desc'),
      href: '/branded-academies'
    },
    {
      key: 'analytics',
      title: $t('nav.product_menu.analytics.title'),
      icon: ChartNoAxesCombined,
      description: $t('nav.product_menu.analytics.desc'),
      href: '/analytics'
    },
    {
      key: 'integrations',
      title: $t('nav.product_menu.integrations.title'),
      icon: PlugZap,
      description: $t('nav.product_menu.integrations.desc'),
      href: '/integrations'
    },
    {
      key: 'plugins',
      title: $t('nav.product_menu.plugins.title'),
      icon: Puzzle,
      description: $t('nav.product_menu.plugins.desc'),
      href: '/plugins'
    }
  ]);

  const useCaseItems: NavItem[] = $derived([
    {
      key: 'customer-education',
      title: $t('nav.use_cases.customer.title'),
      icon: GraduationCap,
      description: $t('nav.use_cases.customer.desc'),
      href: '/customer-education'
    },
    {
      key: 'partner-training',
      title: $t('nav.use_cases.partner.title'),
      icon: Handshake,
      description: $t('nav.use_cases.partner.desc'),
      href: '/partner-training'
    },
    {
      key: 'cohort-training',
      title: $t('nav.use_cases.cohort.title'),
      icon: UsersRound,
      description: $t('nav.use_cases.cohort.desc'),
      href: '/cohort-training'
    },
    {
      key: 'certification-programs',
      title: $t('nav.use_cases.certification.title'),
      icon: Award,
      description: $t('nav.use_cases.certification.desc'),
      href: '/certification-programs'
    },
    {
      key: 'compliance-training',
      title: $t('nav.use_cases.compliance.title'),
      icon: ShieldCheck,
      description: $t('nav.use_cases.compliance.desc'),
      href: '/compliance-training'
    }
  ]);

  const industryItems: NavItem[] = $derived([
    { key: 'software', title: $t('nav.industries.software'), icon: AppWindow, href: '/industries/software' },
    {
      key: 'manufacturing',
      title: $t('nav.industries.manufacturing'),
      icon: Factory,
      href: '/industries/manufacturing'
    },
    {
      key: 'public-sector',
      title: $t('nav.industries.public_sector'),
      icon: Landmark,
      href: '/industries/public-sector'
    },
    { key: 'retail', title: $t('nav.industries.retail'), icon: Store, href: '/industries/retail' },
    { key: 'it-services', title: $t('nav.industries.it_services'), icon: Server, href: '/industries/it-services' },
    {
      key: 'financial-services',
      title: $t('nav.industries.financial_services'),
      icon: Banknote,
      href: '/industries/financial-services'
    },
    { key: 'healthcare', title: $t('nav.industries.healthcare'), icon: HeartPulse, href: '/industries/healthcare' },
    { key: 'education', title: $t('nav.industries.education'), icon: BookOpen, href: '/industries/education' }
  ]);

  const resourceItems: NavItem[] = $derived([
    {
      key: 'customers',
      title: $t('nav.resources_menu.cases.title'),
      icon: Quote,
      description: $t('nav.resources_menu.cases.desc'),
      href: '/customers'
    },
    {
      key: 'automation',
      title: $t('nav.resources_menu.automation.title'),
      icon: Braces,
      description: $t('nav.resources_menu.automation.desc'),
      href: '/automation'
    },
    {
      key: 'mcp-recipes',
      title: $t('nav.resources_menu.mcp_recipes.title'),
      icon: Server,
      description: $t('nav.resources_menu.mcp_recipes.desc'),
      href: '/mcp-recipes'
    },
    {
      key: 'help-center',
      title: $t('nav.resources_menu.help.title'),
      icon: CircleQuestionMark,
      description: $t('nav.resources_menu.help.desc'),
      href: PRODUCT_URLS.help,
      external: true
    }
  ]);

  const solutionsColumns: NavColumn[] = $derived([
    { heading: $t('nav.by_use_case'), items: useCaseItems },
    { heading: $t('nav.by_industry'), variant: 'chips', items: industryItems }
  ]);

  const mobileRows: MobileRow[] = $derived([
    { key: 'product', kind: 'accordion', label: $t('nav.product'), columns: [{ items: productItems }] },
    { key: 'solutions', kind: 'accordion', label: $t('nav.solutions'), columns: solutionsColumns },
    { key: 'resources', kind: 'accordion', label: $t('nav.resources'), columns: [{ items: resourceItems }] },
    { key: 'pricing', kind: 'link', label: $t('nav.pricing'), href: '/pricing' },
    { key: 'about', kind: 'link', label: $t('nav.about'), href: '/about' }
  ]);

  let scrolled = $state(false);
  let sheetOpen = $state(false);
  let openDropdown = $state<string | null>(null);
  let mobileAccordion = $state<string | null>(null);
  let burgerButton = $state<HTMLButtonElement | null>(null);
  let reduceMotion = $state(false);
  let hoverCloseTimeout: ReturnType<typeof setTimeout> | null = null;

  const isHomepage = $derived(activeLink === '/' || activeLink === '/en');

  function linkHref(item: { href: string; hash?: string }) {
    if (isHomepage && item.hash) return item.hash;

    return localHref(item.href);
  }

  function isCurrent(href: string) {
    if (!href.startsWith('/') || href.includes('#')) return false;

    const localized = localHref(href);
    if (activeLink === localized) return true;

    return localized !== '/' && localized !== '/en' && activeLink.startsWith(`${localized}/`);
  }

  function isSectionCurrent(items: NavItem[]) {
    return items.some((item) => isCurrent(item.href));
  }

  function getLenis() {
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;

    return lenis ?? null;
  }

  function toggleDropdown(id: string, event: MouseEvent) {
    event.stopPropagation();
    if (hoverCloseTimeout) clearTimeout(hoverCloseTimeout);
    openDropdown = openDropdown === id ? null : id;
  }

  function closeDropdowns() {
    if (hoverCloseTimeout) clearTimeout(hoverCloseTimeout);
    openDropdown = null;
  }

  function handleDropdownEnter(id: string) {
    if (hoverCloseTimeout) clearTimeout(hoverCloseTimeout);
    openDropdown = id;
  }

  function handleDropdownLeave() {
    if (hoverCloseTimeout) clearTimeout(hoverCloseTimeout);
    hoverCloseTimeout = setTimeout(() => {
      openDropdown = null;
    }, 120);
  }

  function toggleSheet() {
    sheetOpen = !sheetOpen;

    if (!sheetOpen) {
      mobileAccordion = null;
    }
  }

  function closeSheet() {
    sheetOpen = false;
    mobileAccordion = null;
  }

  function toggleMobileAccordion(id: string) {
    mobileAccordion = mobileAccordion === id ? null : id;
  }

  $effect(() => {
    if (!sheetOpen) return;

    const lenis = getLenis();
    lenis?.stop();

    const { body } = document;
    const previousOverflow = body.style.overflow;
    body.style.overflow = 'hidden';

    return () => {
      body.style.overflow = previousOverflow;
      lenis?.start();
    };
  });

  onMount(() => {
    const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopQuery = window.matchMedia('(min-width: 1024px)');

    const syncReduceMotion = () => {
      reduceMotion = reduceMotionQuery.matches;
    };

    const handleDesktopChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        closeSheet();
      }
    };

    const handleScroll = () => {
      scrolled = window.scrollY > 8;
    };

    const handleClick = (event: MouseEvent) => {
      if (!(event.target as HTMLElement).closest('.nav-dd')) {
        closeDropdowns();
      }
    };

    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;

      closeDropdowns();

      if (sheetOpen) {
        closeSheet();
        burgerButton?.focus();
      }
    };

    syncReduceMotion();
    reduceMotionQuery.addEventListener('change', syncReduceMotion);
    desktopQuery.addEventListener('change', handleDesktopChange);
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKeydown);
    handleScroll();

    return () => {
      reduceMotionQuery.removeEventListener('change', syncReduceMotion);
      desktopQuery.removeEventListener('change', handleDesktopChange);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', handleClick);
      document.removeEventListener('keydown', handleKeydown);
    };
  });
</script>

{#snippet language_switcher()}
  <div
    class="flex items-center gap-1 rounded-[10px] border border-[var(--line-2)] bg-white p-0.5"
    aria-label={$t('nav.language')}
  >
    {#each ['vi', 'en'] as const as option (option)}
      <a
        href={pathInLocale(activeLink, option)}
        hreflang={option}
        lang={option}
        aria-current={locale === option ? 'true' : undefined}
        class={cn(
          'cursor-pointer rounded-[7px] px-2 py-1 text-xs font-semibold uppercase no-underline transition-colors duration-200',
          locale === option ? 'bg-[var(--ink)] text-white' : 'text-[var(--muted)] hover:bg-[var(--panel)]'
        )}
        onclick={() => remember(option)}
      >
        {option}
      </a>
    {/each}
  </div>
{/snippet}

{#snippet desktopTrigger(id: string, label: string, items: NavItem[])}
  <button
    class="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[14.5px] font-medium text-gray-700 transition-colors hover:bg-[var(--panel)]"
    class:bg-[var(--panel)]={openDropdown === id || isSectionCurrent(items)}
    type="button"
    aria-expanded={openDropdown === id}
    aria-controls={`${id}-menu`}
    onclick={(event) => toggleDropdown(id, event)}
  >
    {label}
    <svg
      class="transition-transform duration-200"
      class:rotate-180={openDropdown === id}
      width="10"
      height="10"
      viewBox="0 0 10 10"
      aria-hidden="true"
    >
      <path
        d="M2 3.5l3 3 3-3"
        stroke="currentColor"
        stroke-width="1.4"
        fill="none"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  </button>
{/snippet}

{#snippet desktopRowItem(item: NavItem)}
  <a
    class="flex items-start gap-3.5 rounded-[10px] p-3 hover:bg-[var(--panel)]"
    class:bg-[var(--panel)]={isCurrent(item.href)}
    href={linkHref(item)}
    target={item.external ? '_blank' : undefined}
    rel={item.external ? 'noopener noreferrer' : undefined}
    aria-current={isCurrent(item.href) ? 'page' : undefined}
    onclick={closeDropdowns}
  >
    <i
      class="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-[10px] bg-[#eef2fd] text-[15px] text-[var(--blue)] not-italic"
      ><item.icon size={15} aria-hidden="true" /></i
    >
    <span>
      <b class="block text-[14.5px] font-medium text-[var(--ink)]">{item.title}</b>
      {#if item.description}
        <em class="mt-0.5 block text-[13px] leading-snug text-[var(--muted)] not-italic">{item.description}</em>
      {/if}
    </span>
  </a>
{/snippet}

{#snippet desktopChipItem(item: NavItem)}
  <a
    class="flex items-center gap-3 rounded-[10px] px-1.5 py-2.5 hover:bg-white"
    class:bg-white={isCurrent(item.href)}
    href={linkHref(item)}
    aria-current={isCurrent(item.href) ? 'page' : undefined}
    onclick={closeDropdowns}
  >
    <i
      class="grid h-[30px] w-[30px] shrink-0 place-items-center rounded-[10px] bg-[#e8ecfb] text-[13px] text-[var(--blue)] not-italic"
      ><item.icon size={13} aria-hidden="true" /></i
    >
    <b class="text-[14.5px] font-medium text-[var(--ink)]">{item.title}</b>
  </a>
{/snippet}

{#snippet mobileItem(item: NavItem)}
  <a
    class="flex items-center gap-3.5 rounded-[10px] p-2.5 transition-colors hover:bg-[var(--panel)] active:bg-[var(--panel)]"
    class:bg-[var(--panel)]={isCurrent(item.href)}
    href={linkHref(item)}
    target={item.external ? '_blank' : undefined}
    rel={item.external ? 'noopener noreferrer' : undefined}
    aria-current={isCurrent(item.href) ? 'page' : undefined}
    onclick={closeSheet}
  >
    <i
      class="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px] bg-[#eef3fe] text-[16px] text-[var(--blue)] not-italic"
      ><item.icon size={16} aria-hidden="true" /></i
    >
    <span>
      <b class="block text-[15.5px] font-medium text-[var(--ink)]">{item.title}</b>
      {#if item.description}
        <em class="mt-0.5 block text-[13.5px] leading-snug text-[var(--muted)] not-italic">{item.description}</em>
      {/if}
    </span>
  </a>
{/snippet}

{#snippet mobileChipItem(item: NavItem)}
  <a
    class="flex min-h-12 items-center gap-2.5 rounded-[10px] border border-[var(--line)] bg-[var(--soft)] px-2.5 py-1.5 transition-colors hover:border-[#cddcfc] hover:bg-[#eef3fe] active:border-[#cddcfc] active:bg-[#eef3fe]"
    class:border-[#cddcfc]={isCurrent(item.href)}
    class:bg-[#eef3fe]={isCurrent(item.href)}
    href={linkHref(item)}
    aria-current={isCurrent(item.href) ? 'page' : undefined}
    onclick={closeSheet}
  >
    <i
      class="grid h-7 w-7 shrink-0 place-items-center rounded-[10px] bg-white text-[13px] text-[var(--blue)] not-italic"
      ><item.icon size={13} aria-hidden="true" /></i
    >
    <b class="text-[13.5px] leading-tight font-medium text-[var(--ink)]">{item.title}</b>
  </a>
{/snippet}

<header
  class="nav-header sticky top-0 z-50 border-b border-transparent bg-white/82 backdrop-blur-[14px] backdrop-saturate-[1.6] transition-[border-color,background-color] duration-300"
  class:border-b-[var(--line)]={scrolled}
  data-menu-open={sheetOpen}
  style="--line: #ebebed; --blue: #0542cc; --blue-h: #0233bd; --ink: #0e0f13; --muted: #6b6e76; --panel: #f5f5f4; --soft: #fafaf9; --line-2: #e2e2e5; --ease: cubic-bezier(0.22, 1, 0.36, 1);"
>
  <div class="mx-auto flex h-16 max-w-[1240px] items-center gap-6 px-5 sm:px-7">
    <a
      class="inline-flex shrink-0 items-center gap-2.5 text-[17px] font-semibold tracking-tight text-[var(--ink)] no-underline"
      href={localHref('/')}
      aria-label="ClassroomHub"
    >
      <img src="/logo.svg" width="26" height="19" alt="" />
      <span>ClassroomHub</span>
    </a>

    <nav class="nav-desktop items-center gap-1" style="margin: 0 auto;" aria-label="Main">
      <div
        class="nav-dd relative"
        onmouseenter={() => handleDropdownEnter('product')}
        onmouseleave={handleDropdownLeave}
      >
        {@render desktopTrigger('product', $t('nav.product'), productItems)}
        {#if openDropdown === 'product'}
          <div
            id="product-menu"
            class="absolute top-[calc(100%+10px)] -left-3 z-[60] w-[340px] rounded-[10px] border border-[var(--line)] bg-white p-2 text-left shadow-lg"
          >
            {#each productItems as item (item.key)}
              {@render desktopRowItem(item)}
            {/each}
          </div>
        {/if}
      </div>

      <div
        class="nav-dd relative"
        onmouseenter={() => handleDropdownEnter('solutions')}
        onmouseleave={handleDropdownLeave}
      >
        {@render desktopTrigger('solutions', $t('nav.solutions'), [...useCaseItems, ...industryItems])}
        {#if openDropdown === 'solutions'}
          <div
            id="solutions-menu"
            class="absolute top-[calc(100%+10px)] left-1/2 z-[60] w-[680px] -translate-x-[40%] rounded-[10px] border border-[var(--line)] bg-white p-3.5 text-left shadow-lg"
          >
            <div class="grid grid-cols-[1fr_1.05fr] gap-3.5">
              <div>
                <p class="m-0 px-3 py-1.5 pb-2 text-xs font-medium tracking-widest text-[var(--muted)] uppercase">
                  {solutionsColumns[0].heading}
                </p>
                {#each useCaseItems as item (item.key)}
                  {@render desktopRowItem(item)}
                {/each}
              </div>
              <div class="rounded-[10px] bg-[var(--panel)] p-2">
                <p class="m-0 px-1.5 py-1.5 pb-2 text-xs font-medium tracking-widest text-[var(--muted)] uppercase">
                  {solutionsColumns[1].heading}
                </p>
                <div class="grid grid-cols-2 gap-0.5">
                  {#each industryItems as item (item.key)}
                    {@render desktopChipItem(item)}
                  {/each}
                </div>
              </div>
            </div>
            <div
              class="mt-3 flex items-center justify-between rounded-[10px] bg-[var(--panel)] px-4 py-3.5 text-sm text-[var(--muted)]"
            >
              <span>{$t('nav.unsure')}</span>
              <a
                class="font-medium text-[var(--blue)]"
                href="mailto:{SALES_EMAIL}?subject=ClassroomHub%20Demo"
                onclick={closeDropdowns}
              >
                {$t('nav.talk_team')}
              </a>
            </div>
          </div>
        {/if}
      </div>

      <div
        class="nav-dd relative"
        onmouseenter={() => handleDropdownEnter('resources')}
        onmouseleave={handleDropdownLeave}
      >
        {@render desktopTrigger('resources', $t('nav.resources'), resourceItems)}
        {#if openDropdown === 'resources'}
          <div
            id="resources-menu"
            class="absolute top-[calc(100%+10px)] right-[-12px] z-[60] w-[340px] rounded-[10px] border border-[var(--line)] bg-white p-2 text-left shadow-lg"
          >
            {#each resourceItems as item (item.key)}
              {@render desktopRowItem(item)}
            {/each}
          </div>
        {/if}
      </div>

      <a
        class="rounded-full px-3 py-2 text-[14.5px] font-medium text-gray-700 transition-colors hover:bg-[var(--panel)]"
        class:bg-[var(--panel)]={isCurrent('/pricing')}
        href={localHref('/pricing')}
        aria-current={isCurrent('/pricing') ? 'page' : undefined}>{$t('nav.pricing')}</a
      >
      <a
        class="rounded-full px-3 py-2 text-[14.5px] font-medium text-gray-700 transition-colors hover:bg-[var(--panel)]"
        class:bg-[var(--panel)]={isCurrent('/about')}
        href={localHref('/about')}
        aria-current={isCurrent('/about') ? 'page' : undefined}>{$t('nav.about')}</a
      >
    </nav>

    <div class="nav-desktop items-center gap-2" style="margin-left: auto;">
      {@render language_switcher()}
      <a
        class="inline-flex h-10 items-center justify-center rounded-[10px] border border-[var(--line-2)] bg-white px-[16px] text-[14.5px] font-medium text-[var(--ink)] transition-colors hover:bg-[var(--soft)] active:scale-[0.97]"
        href="{PRODUCT_URLS.dashboard}/login">{$t('nav.login')}</a
      >
      <a
        class="inline-flex h-10 items-center justify-center rounded-[10px] bg-[var(--blue)] px-[16px] text-[14.5px] font-medium text-white transition-colors hover:bg-[var(--blue-h)] active:scale-[0.97]"
        href="{PRODUCT_URLS.dashboard}/signup">{$t('nav.start_free')}</a
      >
    </div>

    <button
      class="nav-burger relative ml-auto h-10 w-10 shrink-0 rounded-[10px] lg:hidden"
      bind:this={burgerButton}
      type="button"
      aria-label={sheetOpen ? $t('nav.close_menu') : $t('nav.open_menu')}
      aria-expanded={sheetOpen}
      aria-controls="mobile-menu"
      onclick={toggleSheet}
    >
      <span class="nav-burger-bar top-[16.25px]"></span>
      <span class="nav-burger-bar top-[22.25px]"></span>
    </button>
  </div>

  {#if sheetOpen}
    <div
      id="mobile-menu"
      class="nav-sheet absolute inset-x-0 top-full flex-col border-t border-[var(--line)] bg-white"
      style="height: calc(100dvh - 64px);"
      role="region"
      aria-label="Menu"
      transition:fly={{ y: -8, duration: reduceMotion ? 0 : 260, easing: cubicOut }}
    >
      <div class="flex-1 overflow-y-auto overscroll-contain px-4 pt-2 pb-6" data-lenis-prevent>
        {#each mobileRows as row, index (row.key)}
          <div class="nav-sheet-row border-b border-[var(--line)]" style="--i: {index}">
            {#if row.kind === 'accordion'}
              <button
                class="flex min-h-[60px] w-full items-center justify-between gap-3 px-1 text-left"
                type="button"
                aria-expanded={mobileAccordion === row.key}
                aria-controls={`mobile-panel-${row.key}`}
                onclick={() => toggleMobileAccordion(row.key)}
              >
                <span class="text-[19px] leading-tight font-medium tracking-[-0.02em] text-[var(--ink)]">
                  {row.label}
                </span>
                <i class="nav-sheet-chev" data-open={mobileAccordion === row.key}>
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" /></svg>
                </i>
              </button>

              <div class="nav-sheet-panel" id={`mobile-panel-${row.key}`} data-open={mobileAccordion === row.key}>
                <div inert={mobileAccordion !== row.key}>
                  <div class="pb-3.5">
                    {#each row.columns as column, columnIndex (column.heading ?? columnIndex)}
                      {#if column.heading}
                        <p
                          class="mx-1 mt-2.5 mb-1.5 px-2 text-[12px] font-medium tracking-[0.08em] text-[var(--muted)] uppercase"
                        >
                          {column.heading}
                        </p>
                      {/if}

                      {#if column.variant === 'chips'}
                        <div class="mt-3 grid grid-cols-2 gap-1.5">
                          {#each column.items as item (item.key)}
                            {@render mobileChipItem(item)}
                          {/each}
                        </div>
                      {:else}
                        <div class="grid gap-0.5">
                          {#each column.items as item (item.key)}
                            {@render mobileItem(item)}
                          {/each}
                        </div>
                      {/if}
                    {/each}
                  </div>
                </div>
              </div>
            {:else}
              <a
                class="nav-sheet-link flex min-h-[60px] items-center justify-between gap-3 px-1"
                class:rounded-[10px]={isCurrent(row.href)}
                class:bg-[var(--panel)]={isCurrent(row.href)}
                href={linkHref(row)}
                data-current={isCurrent(row.href)}
                aria-current={isCurrent(row.href) ? 'page' : undefined}
                onclick={closeSheet}
              >
                <span>{row.label}</span>
                <i class="nav-sheet-go">
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
                </i>
              </a>
            {/if}
          </div>
        {/each}
      </div>

      <div
        class="shrink-0 border-t border-[var(--line)] bg-white px-4 pt-3.5 pb-[calc(14px+env(safe-area-inset-bottom))]"
      >
        <div class="mb-3 flex justify-center">
          {@render language_switcher()}
        </div>
        <div class="grid grid-cols-2 gap-2">
          <Button
            href="{PRODUCT_URLS.dashboard}/login"
            variant="outline"
            size="lg"
            class="w-full text-[15px]"
            onclick={closeSheet}
          >
            {$t('nav.login')}
          </Button>
          <Button
            href="{PRODUCT_URLS.dashboard}/signup"
            variant="default"
            size="lg"
            class="w-full text-[15px]"
            onclick={closeSheet}
          >
            {$t('nav.start_free')}
          </Button>
        </div>
        <a
          class="mt-3 block text-center text-sm text-[var(--muted)]"
          href="mailto:{SALES_EMAIL}?subject=ClassroomHub%20Demo"
          onclick={closeSheet}
        >
          {$t('nav.unsure')}
          <b class="font-medium text-[var(--blue)]">{$t('nav.contact_sales')}</b>
        </a>
      </div>
    </div>
  {/if}
</header>

<style>
  .nav-desktop {
    display: none;
  }

  .nav-sheet {
    display: flex;
  }

  @media (min-width: 64rem) {
    .nav-desktop {
      display: flex;
    }

    .nav-sheet {
      display: none;
    }
  }

  .nav-header[data-menu-open='true'] {
    background-color: #fff;
    border-bottom-color: var(--line);
  }

  .nav-burger {
    background: var(--panel);
    border: 0;
    transition: background 0.2s;
  }

  .nav-burger[aria-expanded='true'] {
    background: #cddcfc;
  }

  .nav-burger-bar {
    position: absolute;
    left: 13px;
    right: 13px;
    height: 1.5px;
    background: var(--ink);
    transition: transform 0.35s var(--ease);
  }

  .nav-burger[aria-expanded='true'] .nav-burger-bar:first-child {
    transform: translateY(3px) rotate(45deg);
  }

  .nav-burger[aria-expanded='true'] .nav-burger-bar:last-child {
    transform: translateY(-3px) rotate(-45deg);
  }

  .nav-sheet-row {
    animation: nav-sheet-row-in 0.5s var(--ease) backwards;
    animation-delay: calc(var(--i, 0) * 35ms + 60ms);
  }

  @keyframes nav-sheet-row-in {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
  }

  .nav-sheet-chev,
  .nav-sheet-go {
    display: grid;
    width: 32px;
    height: 32px;
    flex: none;
    place-items: center;
    border-radius: 10px;
    background: var(--panel);
    color: var(--ink);
    transition:
      background 0.2s,
      color 0.2s;
  }

  .nav-sheet-chev svg,
  .nav-sheet-go svg {
    width: 14px;
    height: 14px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
    transition: transform 0.35s var(--ease);
  }

  .nav-sheet-chev[data-open='true'] {
    background: var(--blue);
    color: #fff;
  }

  .nav-sheet-chev[data-open='true'] svg {
    transform: rotate(180deg);
  }

  .nav-sheet-panel {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.4s var(--ease);
  }

  .nav-sheet-panel[data-open='true'] {
    grid-template-rows: 1fr;
  }

  .nav-sheet-panel > * {
    min-height: 0;
    overflow: hidden;
  }

  .nav-sheet-link {
    font-family: inherit;
    font-size: 19px;
    font-weight: 500;
    line-height: 1.2;
    letter-spacing: -0.02em;
    color: var(--ink);
  }

  .nav-sheet-link[data-current='true'] {
    margin-top: 4px;
    margin-bottom: 4px;
    padding-left: 16px;
    padding-right: 16px;
    color: var(--blue);
  }

  .nav-sheet-link[data-current='true'] span::after {
    content: '';
    display: inline-block;
    width: 6px;
    height: 6px;
    margin-left: 10px;
    border-radius: 999px;
    background: currentColor;
    vertical-align: middle;
  }

  @media (prefers-reduced-motion: reduce) {
    .nav-sheet-row {
      animation: none;
    }

    .nav-sheet-panel,
    .nav-sheet-chev svg,
    .nav-burger-bar {
      transition: none;
    }
  }
</style>
