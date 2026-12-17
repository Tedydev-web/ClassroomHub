<script lang="ts">
  import { page } from '$app/state';
  import { SALES_EMAIL } from '@cio/utils/constants';
  import { DEFAULT_LOCALE, pathInLocale, t, type Locale } from '$lib/i18n';
  import type { UseCase } from '$lib/data/use-cases';
  import StoryCarousel from '$lib/components/homepage/story-carousel.svelte';
  import CtaSection from '$lib/components/homepage/cta-section.svelte';
  import CompaniesStrip from '$lib/components/homepage/companies-strip.svelte';

  let { useCase }: { useCase: UseCase } = $props();
  let locale = $derived((page.data.locale ?? DEFAULT_LOCALE) as Locale);
</script>

<section class="fh" data-hero aria-labelledby="hero-title">
  <div class="fh-panel">
    <div
      class="fh-photo"
      style="background-image:url({useCase.bg});background-position:50% 40%"
      role="img"
      aria-label="{useCase.heroTitle} {useCase.heroEm}"
    ></div>
    <div class="fh-card k-fade" style="--d:0">
      <span class="fh-tab">{useCase.tab}</span>
      <a class="logo fh-badge" href={pathInLocale('/', locale)} aria-label="ClassroomHub">
        <img src="/logo.svg" width="26" height="19" alt="" /><span>ClassroomHub</span>
      </a>
      <h1 class="k-title" id="hero-title">{useCase.heroTitle} <em>{useCase.heroEm}</em></h1>
      <p class="k-sub">{useCase.heroSub}</p>
      <div class="fh-cta">
        <a class="btn btn-blue" href="/signup">
          {$t('nav.start_free')}
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
        <a class="btn btn-line" href="mailto:{SALES_EMAIL}?subject=ClassroomHub%20Demo">{$t('nav.contact_sales')}</a>
      </div>
    </div>
  </div>
</section>

<CompaniesStrip />

<section class="kg-sec" id="features" aria-labelledby="grid-title">
  <div class="k-head" data-rv>
    <div>
      <span class="k-eyebrow">{useCase.tab}</span>
      <h2 class="h2" id="grid-title">{useCase.kgHead}</h2>
    </div>
    <p>{useCase.kgSub}</p>
  </div>
  <div class="kg">
    {#each useCase.kgCards as card, i (card.title)}
      <article class="kg-card" data-rv style="--rv:{i % 3}">
        {@html card.ill}
        <div class="kg-txt">
          <h3>{card.title}</h3>
          <p>{card.desc}</p>
        </div>
      </article>
    {/each}
  </div>
</section>

<section class="fc-sec" id="more" aria-label={useCase.tab}>
  {#each useCase.fcCards as card, i (card.title)}
    <article class="fc" class:fc-rev={i % 2 === 1} data-rv>
      <div class="fc-media" style="--op:50% 30%">
        <img class="fc-bg" src={card.image} alt="" loading="lazy" />
        <div class="g g-bot g-solid">
          <div class="g-head"><b>{card.pill}</b><span>ClassroomHub</span></div>
          <div class="g-list"><div class="g-li"><span>{card.desc.slice(0, 60)}</span></div></div>
        </div>
      </div>
      <div class="fc-body">
        <span class="fc-pill" class:violet={i === 0}>{card.pill}</span>
        <h3 class="fc-h">{card.title}</h3>
        <p class="fc-p">{card.desc}</p>
        <div class="fc-feat">
          <span class="fc-feat-l">{$t('use_cases.features_label')}</span>
          <ul>
            {#each card.features as feat (feat)}<li>{feat}</li>{/each}
          </ul>
        </div>
      </div>
    </article>
  {/each}
</section>

<StoryCarousel />

<CtaSection />
