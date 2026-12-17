<script lang="ts">
  import { page } from '$app/state';
  import { CONTACT, PRODUCT_URLS } from '@cio/utils/constants';
  import { DEFAULT_LOCALE, pathInLocale, t, type Locale } from '$lib/i18n';
  import Award from '@lucide/svelte/icons/award';
  import BookOpen from '@lucide/svelte/icons/book-open';
  import Braces from '@lucide/svelte/icons/braces';
  import Building2 from '@lucide/svelte/icons/building-2';
  import Calculator from '@lucide/svelte/icons/calculator';
  import ChartNoAxesCombined from '@lucide/svelte/icons/chart-no-axes-combined';
  import CircleQuestionMark from '@lucide/svelte/icons/circle-question-mark';
  import CreditCard from '@lucide/svelte/icons/credit-card';
  import Globe from '@lucide/svelte/icons/globe';
  import GraduationCap from '@lucide/svelte/icons/graduation-cap';
  import Handshake from '@lucide/svelte/icons/handshake';
  import LayoutTemplate from '@lucide/svelte/icons/layout-template';
  import LifeBuoy from '@lucide/svelte/icons/life-buoy';
  import PlugZap from '@lucide/svelte/icons/plug-zap';
  import Puzzle from '@lucide/svelte/icons/puzzle';
  import ScrollText from '@lucide/svelte/icons/scroll-text';
  import Server from '@lucide/svelte/icons/server';
  import ShieldCheck from '@lucide/svelte/icons/shield-check';
  import Sparkles from '@lucide/svelte/icons/sparkles';
  import UsersRound from '@lucide/svelte/icons/users-round';
  import { onMount } from 'svelte';
  import type { Component } from 'svelte';

  type FooterLink = {
    label: string;
    href: string;
    icon?: Component;
    external?: boolean;
  };

  type FooterGroup = {
    title: string;
    links: FooterLink[];
  };

  let locale = $derived((page.data.locale ?? DEFAULT_LOCALE) as Locale);

  function localHref(path: string): string {
    return path.startsWith('/') && !path.startsWith('//') ? pathInLocale(path, locale) : path;
  }

  let footerEl: HTMLElement;
  let revealed = $state(false);
  let animDone = $state(false);
  let letterEls = $state<HTMLElement[]>([]);

  const contactChannels = $derived([
    { label: CONTACT.email, href: `mailto:${CONTACT.email}`, external: false },
    { label: `Zalo · ${CONTACT.phoneDisplay}`, href: CONTACT.zalo, external: true },
    { label: `Telegram · ${CONTACT.telegramHandle}`, href: CONTACT.telegram, external: true },
    { label: $t('footer.facebook'), href: CONTACT.facebook, external: true },
    { label: CONTACT.phoneDisplay, href: `tel:${CONTACT.phoneDial}`, external: false }
  ]);

  const groups: FooterGroup[] = $derived([
    {
      title: $t('footer.col_product'),
      links: [
        { label: $t('nav.product_menu.agents.title'), href: localHref('/ai-agents'), icon: Sparkles },
        { label: $t('nav.product_menu.academy.title'), href: localHref('/branded-academies'), icon: LayoutTemplate },
        { label: $t('nav.product_menu.analytics.title'), href: localHref('/analytics'), icon: ChartNoAxesCombined },
        { label: $t('nav.product_menu.integrations.title'), href: localHref('/integrations'), icon: PlugZap },
        { label: $t('nav.product_menu.plugins.title'), href: localHref('/plugins'), icon: Puzzle },
        { label: $t('footer.pricing'), href: localHref('/pricing'), icon: CreditCard }
      ]
    },
    {
      title: $t('footer.solutions'),
      links: [
        { label: $t('footer.customer_education'), href: localHref('/customer-education'), icon: GraduationCap },
        { label: $t('footer.partner_training'), href: localHref('/partner-training'), icon: Handshake },
        { label: $t('nav.use_cases.cohort.title'), href: localHref('/cohort-training'), icon: UsersRound },
        { label: $t('nav.use_cases.certification.title'), href: localHref('/certification-programs'), icon: Award },
        { label: $t('footer.compliance_training'), href: localHref('/compliance-training'), icon: ShieldCheck }
      ]
    },
    {
      title: $t('footer.col_automation'),
      links: [
        { label: $t('footer.api_mcp'), href: localHref('/automation'), icon: Braces },
        { label: $t('footer.mcp_recipes'), href: localHref('/mcp-recipes'), icon: Server },
        { label: $t('footer.public_courses'), href: localHref('/public-courses'), icon: Globe },
        { label: $t('footer.teach'), href: localHref('/teach'), icon: GraduationCap }
      ]
    },
    {
      title: $t('footer.resources'),
      links: [
        { label: $t('nav.resources_menu.cases.title'), href: localHref('/customers'), icon: BookOpen },
        { label: $t('footer.docs_vs_academy'), href: localHref('/docs-vs-company-academy'), icon: BookOpen },
        { label: $t('footer.roi_calculator'), href: localHref('/customer-academy-roi-calculator'), icon: Calculator },
        { label: $t('footer.help_center'), href: PRODUCT_URLS.help, icon: CircleQuestionMark, external: true }
      ]
    },
    {
      title: $t('footer.company'),
      links: [
        { label: $t('nav.about'), href: localHref('/about'), icon: Building2 },
        { label: $t('footer.support'), href: `mailto:${CONTACT.email}`, icon: LifeBuoy },
        { label: $t('footer.terms'), href: localHref('/tos'), icon: ScrollText },
        { label: $t('footer.privacy'), href: localHref('/privacy'), icon: ShieldCheck }
      ]
    }
  ]);

  const wordmarkLetters = [...'ClassroomHub'];

  function handlePointerMove(event: PointerEvent) {
    if (!animDone) return;
    letterEls.forEach((letter) => {
      const box = letter.getBoundingClientRect();
      const distance = Math.abs(event.clientX - (box.left + box.width / 2)) / box.width;
      letter.style.setProperty('--lift', (Math.exp((-distance * distance) / 2.2) * -0.14).toFixed(3) + 'em');
    });
  }

  function handlePointerLeave() {
    letterEls.forEach((letter) => letter.style.removeProperty('--lift'));
  }

  onMount(() => {
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      revealed = true;
      animDone = true;
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        revealed = true;
        setTimeout(() => (animDone = true), 1400);
        observer.disconnect();
      },
      { threshold: 0.18 }
    );
    observer.observe(footerEl);

    return () => observer.disconnect();
  });
</script>

<footer
  bind:this={footerEl}
  class="overflow-hidden border-t border-[var(--line)] bg-white"
  class:ft-revealed={revealed}
  class:ft-done={animDone}
  style="--line: #ebebed; --blue: #0542cc; --ink: #0e0f13; --muted: #6b6e76; --panel: #f5f5f4; --ease: cubic-bezier(0.22, 1, 0.36, 1); --spring: cubic-bezier(0.34, 1.56, 0.64, 1); --line-2: #e2e2e5;"
>
  <div class="mx-auto max-w-[1240px] px-12 pt-16 pb-7 max-md:px-4 max-md:pt-12 max-md:pb-6">
    <div class="grid grid-cols-5 gap-8 max-[980px]:grid-cols-2 max-[980px]:gap-x-4 max-[980px]:gap-y-7">
      {#each groups as group, i (group.title)}
        <div class="ft-col grid content-start gap-3 text-[15px]" style="--i: {i};">
          <b class="mb-2.5 font-normal text-[var(--muted)]">{group.title}</b>
          {#each group.links as link (link.label)}
            <a
              class="ft-link flex w-fit items-center gap-2 text-[var(--ink)] transition-colors duration-200 hover:text-[var(--blue)]"
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
            >
              {#if link.icon}
                <span class="ft-icon shrink-0">
                  <link.icon size={15} strokeWidth={1.75} aria-hidden="true" />
                </span>
              {/if}
              <span class="ft-label">{link.label}</span>
            </a>
          {/each}
        </div>
      {/each}
    </div>

    <div class="mt-[72px] flex items-center gap-[18px] select-none max-[980px]:mt-12 max-[980px]:gap-3">
      <img class="ft-logo h-auto w-[50px] lg:w-[95px]" src="/logo.svg" alt="" />
      <span
        class="ft-wordmark -mb-[0.06em] inline-flex overflow-hidden pb-[0.06em] text-[80px] leading-[0.9] font-semibold tracking-[-0.055em] whitespace-nowrap text-[var(--ink)] max-[980px]:text-[11vw]"
        role="img"
        aria-label="ClassroomHub"
        onpointermove={handlePointerMove}
        onpointerleave={handlePointerLeave}
      >
        {#each wordmarkLetters as letter, idx}
          <i bind:this={letterEls[idx]} class="ft-letter inline-block not-italic" aria-hidden="true" style="--i: {idx};"
            >{letter}</i
          >
        {/each}
      </span>
    </div>

    <div
      class="mt-11 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6 text-sm text-[var(--muted)] max-[980px]:flex-col max-[980px]:items-start"
    >
      <div class="flex flex-wrap items-center gap-x-5 gap-y-2">
        {#each contactChannels as channel (channel.label)}
          <a
            href={channel.href}
            target={channel.external ? '_blank' : undefined}
            rel={channel.external ? 'noopener noreferrer' : undefined}
            class="transition-colors duration-200 hover:text-[var(--ink)]"
          >
            {channel.label}
          </a>
        {/each}
      </div>
      <div class="flex flex-wrap items-center gap-5">
        <a
          class="underline decoration-[var(--line-2)] underline-offset-[3px] transition-colors duration-200 hover:text-[var(--ink)] hover:decoration-current"
          href={localHref('/tos')}>{$t('footer.terms')}</a
        >
        <a
          class="underline decoration-[var(--line-2)] underline-offset-[3px] transition-colors duration-200 hover:text-[var(--ink)] hover:decoration-current"
          href={localHref('/privacy')}>{$t('footer.privacy')}</a
        >
        <span>{$t('footer.rights', { year: new Date().getFullYear() })}</span>
      </div>
    </div>
  </div>
</footer>

<style>
  .ft-label {
    background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat;
    transition: background-size 0.3s var(--ease);
  }
  .ft-link:hover .ft-label {
    background-size: 100% 1px;
  }
  .ft-icon {
    display: inline-flex;
    color: var(--muted);
    transition: color 0.2s;
  }
  .ft-link:hover .ft-icon {
    color: var(--blue);
  }

  .ft-col {
    opacity: 0;
    transform: translateY(16px);
    transition:
      opacity 0.6s var(--ease) calc(var(--i) * 70ms),
      transform 0.7s var(--ease) calc(var(--i) * 70ms);
  }
  .ft-revealed .ft-col {
    opacity: 1;
    transform: none;
  }

  .ft-logo {
    opacity: 0;
    transform: scale(0.6) rotate(-20deg);
    transition:
      opacity 0.5s,
      transform 0.8s var(--spring);
  }
  .ft-revealed .ft-logo {
    opacity: 1;
    transform: none;
  }

  .ft-letter {
    transform: translateY(105%) translateY(var(--lift, 0));
    transition: transform 0.9s var(--ease) calc(var(--i) * 45ms);
  }
  .ft-revealed .ft-letter {
    transform: translateY(0) translateY(var(--lift, 0));
  }
  .ft-done .ft-wordmark {
    overflow: visible;
  }
  .ft-done .ft-letter {
    transition: transform 0.45s var(--spring);
  }

  @media (prefers-reduced-motion: reduce) {
    .ft-col,
    .ft-logo,
    .ft-letter {
      opacity: 1;
      transform: none;
      transition: none;
    }
  }
</style>
