<script lang="ts">
  import { page } from '$app/state';
  import { DEFAULT_LOCALE, t, type Locale } from '$lib/i18n';
  import { getProductHighlights, type ProductHighlight } from '$lib/data/testimonials';

  interface Props {
    heading?: string;
    toneWord?: string;
    sectionClass?: string;
  }

  let { heading, toneWord = 'ClassroomHub.', sectionClass = 'ab-sec' }: Props = $props();

  let locale = $derived((page.data.locale ?? DEFAULT_LOCALE) as Locale);
  let highlights = $derived(getProductHighlights(locale));
  let displayHeading = $derived(heading ?? $t('home.highlights.heading'));

  let rows = $derived(
    highlights.length < 6
      ? [highlights]
      : [highlights.filter((_, index) => index % 2 === 0), highlights.filter((_, index) => index % 2 === 1)]
  );
</script>

{#snippet highlightCard(item: ProductHighlight)}
  <figure class="tm-card">
    <figcaption class="tm-author">
      <span class="tm-avatar tm-initials" aria-hidden="true">{item.initials}</span>
      <span class="tm-who">
        <b class="tm-name">{item.name}</b>
        <span class="tm-role">{item.role}</span>
      </span>
    </figcaption>
    <blockquote class="tm-quote">
      {#each item.segments as segment, segmentIndex (segmentIndex)}
        {#if segment.highlight}<mark>{segment.text}</mark>{:else}{segment.text}{/if}
      {/each}
    </blockquote>
  </figure>
{/snippet}

<section class={sectionClass} id="story" aria-label={$t('home.highlights.aria')}>
  <h2 class="h2 story-h" data-split data-rv>{displayHeading} <span class="tone">{toneWord}</span></h2>
  <div class="tm-marquee" data-in data-rv>
    {#each rows as row, rowIndex (rowIndex)}
      <div class="tm-row" class:tm-row-reverse={rowIndex % 2 === 1} style:--tm-card-count={row.length}>
        <div class="tm-track">
          <ul class="tm-group">
            {#each row as item (item.id)}
              <li>{@render highlightCard(item)}</li>
            {/each}
          </ul>
          <ul class="tm-group tm-group-clone" aria-hidden="true" inert>
            {#each row as item (item.id)}
              <li>{@render highlightCard(item)}</li>
            {/each}
          </ul>
        </div>
      </div>
    {/each}
  </div>
</section>

<style>
  .tm-marquee {
    --tm-gap: 16px;
    --tm-card-width: 340px;
    --tm-seconds-per-card: 14s;
    display: grid;
    gap: var(--tm-gap);
    text-align: left;
  }

  .tm-row {
    overflow: hidden;
    -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
    mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  }

  .tm-track {
    display: flex;
    width: max-content;
    animation: tm-scroll calc(var(--tm-card-count) * var(--tm-seconds-per-card)) linear infinite;
  }

  .tm-row-reverse .tm-track {
    animation-direction: reverse;
  }

  .tm-row:hover .tm-track,
  .tm-row:focus-within .tm-track {
    animation-play-state: paused;
  }

  .tm-group {
    display: flex;
    gap: var(--tm-gap);
    margin: 0;
    padding: 4px var(--tm-gap) 8px 0;
    list-style: none;
  }

  .tm-group > li {
    display: flex;
  }

  .tm-card {
    display: flex;
    flex-direction: column;
    gap: 14px;
    width: var(--tm-card-width);
    margin: 0;
    padding: 22px;
    background: #fff;
    border: 1px solid var(--line);
    border-radius: 16px;
    box-shadow: 0 1px 2px rgba(14, 15, 19, 0.04);
    transition:
      border-color 0.3s var(--ease),
      box-shadow 0.3s var(--ease);
  }

  .tm-card:hover {
    border-color: var(--line-2);
    box-shadow: 0 12px 28px -16px rgba(14, 15, 19, 0.18);
  }

  .tm-author {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
  }

  .tm-avatar {
    flex: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: var(--panel);
  }

  .tm-initials {
    display: grid;
    place-items: center;
    color: var(--blue);
    background: var(--blue-t);
    font-size: 13px;
    font-weight: 600;
  }

  .tm-who {
    display: grid;
    min-width: 0;
    line-height: 1.3;
  }

  .tm-name {
    color: var(--ink);
    font-size: 15px;
    font-weight: 500;
  }

  .tm-role {
    overflow: hidden;
    color: var(--muted);
    font-size: 13px;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .tm-quote {
    display: -webkit-box;
    margin: 0;
    overflow: hidden;
    color: #3d4048;
    font-size: 15px;
    line-height: 1.55;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 6;
    line-clamp: 6;
  }

  .tm-quote mark {
    color: var(--ink);
    background: var(--blue-t);
    border-radius: 3px;
    padding: 0 2px;
    -webkit-box-decoration-break: clone;
    box-decoration-break: clone;
  }

  @keyframes tm-scroll {
    to {
      transform: translateX(-50%);
    }
  }

  @media (max-width: 640px) {
    .tm-marquee {
      --tm-gap: 12px;
      --tm-card-width: 280px;
      --tm-seconds-per-card: 11s;
    }

    .tm-card {
      padding: 18px;
    }

    .tm-quote {
      font-size: 14px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .tm-row {
      overflow-x: auto;
      scrollbar-width: thin;
    }

    .tm-track {
      animation: none;
    }

    .tm-group-clone {
      display: none;
    }
  }
</style>
