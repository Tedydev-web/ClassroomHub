<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/state';
  import { SALES_EMAIL } from '@cio/utils/constants';
  import { DEFAULT_LOCALE, pathInLocale, t, type Locale } from '$lib/i18n';
  import PrototypeHead from '$lib/components/homepage/prototype-head.svelte';
  import { getCustomerStories } from '$lib/data/customers';
  import StoryCarousel from '$lib/components/homepage/story-carousel.svelte';
  import FaqSection from '$lib/components/homepage/faq-section.svelte';
  import CtaSection from '$lib/components/homepage/cta-section.svelte';
  import { loadPrototypeScripts } from '$lib/utils/load-prototype-scripts';

  let locale = $derived((page.data.locale ?? DEFAULT_LOCALE) as Locale);
  let stories = $derived(getCustomerStories(locale));

  onMount(() => loadPrototypeScripts(['/home/customers.js', '/home/flow.js']));
</script>

<PrototypeHead />

<main id="top" class="cu">
  <section class="cu-hero" aria-labelledby="cu-title">
    <div class="cu-wrap">
      <span class="ab-pill" data-in>{$t('customers_page.pill')}</span>
      <h1 id="cu-title" data-split>
        {$t('customers_page.title_lead')} <em>{$t('customers_page.title_em')}</em>
        {$t('customers_page.title_tail')}
      </h1>
      <p class="cu-lede" data-in>{$t('customers_page.lede')}</p>
      <div class="cu-hero-ctas" data-in>
        <a class="btn btn-blue" href="/signup">{$t('nav.start_free')}</a>
        <a class="btn btn-line" href="#stories">{$t('customers_page.read_cta')}</a>
      </div>
    </div>
  </section>

  <section class="cu-grid-sec" id="stories" aria-label={$t('customers_page.grid_aria')}>
    <div class="cu-wrap">
      <div class="cu-grid">
        {#each stories as card (card.href)}
          <article class="cu-card" data-in>
            <div class="cu-card-tag"><b>{card.company}</b><span>{card.tag}</span></div>
            <h3><a class="cu-card-link" href={pathInLocale(card.href, locale)}>{card.title}</a></h3>
            <p>&ldquo;{card.quote}&rdquo;</p>
            <div class="cu-card-foot">
              <img src={card.image} alt="" width="40" height="40" />
              <div class="cu-card-who"><b>{card.person}</b><small>{card.role}</small></div>
              <a class="cu-card-go" href={pathInLocale(card.href, locale)}>{$t('customers_page.card_go')}</a>
            </div>
          </article>
        {/each}

        <article class="cu-card cu-card-cta" data-in>
          <div class="cu-card-tag">
            <b>{$t('customers_page.next_team')}</b><span>{$t('customers_page.next_tag')}</span>
          </div>
          <h3>{$t('customers_page.next_title')}</h3>
          <p>{$t('customers_page.next_sub')}</p>
          <div class="cu-card-foot">
            <a class="btn btn-white" href="/signup">{$t('nav.start_free')}</a>
            <a class="cu-card-go" href="mailto:{SALES_EMAIL}?subject=ClassroomHub%20Demo">
              {$t('customers_page.next_demo')}
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>

  <StoryCarousel />

  <FaqSection />

  <CtaSection />
</main>
