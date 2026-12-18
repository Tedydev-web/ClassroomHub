<script lang="ts">
  import { page } from '$app/state';
  import { getFaqItems } from '$lib/data/homepage-data';
  import { DEFAULT_LOCALE, t, type Locale } from '$lib/i18n';

  let locale = $derived((page.data.locale ?? DEFAULT_LOCALE) as Locale);
  let faqItems = $derived(getFaqItems(locale));
  let openIndex = $state(0);

  function toggleItem(index: number, event: MouseEvent) {
    event.preventDefault();
    openIndex = openIndex === index ? -1 : index;
  }
</script>

<section class="cu-faq-sec" id="faq" aria-labelledby="faq-title">
  <div class="cu-wrap">
    <h2 class="cu-h2" id="faq-title" data-split data-rv>{$t('home.faq.heading')}</h2>
    <p class="cu-lead" data-in data-rv>{$t('home.faq.lead')}</p>
    <div class="cu-faq" data-in data-rv>
      {#each faqItems as item, index (item.question)}
        <details open={openIndex === index}>
          <summary onclick={(event) => toggleItem(index, event)}>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      {/each}
    </div>
  </div>
</section>
