<script lang="ts">
  import { onMount } from 'svelte';
  import { Button } from '@cio/ui/base/button';
  import { t } from '$lib/i18n';
  import PrototypeHead from '$lib/components/homepage/prototype-head.svelte';
  import StoryCarousel from '$lib/components/homepage/story-carousel.svelte';
  import CtaSection from '$lib/components/homepage/cta-section.svelte';
  import CompaniesStrip from '$lib/components/homepage/companies-strip.svelte';
  import { avatarDataUri } from '$lib/utils/avatar';
  import { loadPrototypeScripts } from '$lib/utils/load-prototype-scripts';

  const HERO_IMAGES = [
    {
      src: 'https://images.unsplash.com/photo-1758685848208-e108b6af94cc?auto=format&fit=crop&w=1400&q=75',
      alt: ''
    },
    {
      src: 'https://images.unsplash.com/photo-1758691737124-05c5bffe46f0?auto=format&fit=crop&w=1400&q=75',
      alt: ''
    },
    {
      src: 'https://images.unsplash.com/photo-1603201667141-5a2d4c673378?auto=format&fit=crop&w=1400&q=75',
      alt: ''
    },
    {
      src: 'https://images.unsplash.com/photo-1603195827187-459ab02554a0?auto=format&fit=crop&w=1400&q=75',
      alt: ''
    },
    {
      src: 'https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?auto=format&fit=crop&w=1400&q=75',
      alt: ''
    },
    {
      src: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1400&q=75',
      alt: ''
    }
  ];

  const feedAvatars = [
    avatarDataUri('MA', '#0542cc'),
    avatarDataUri('NH', '#0f8a5f'),
    avatarDataUri('DK', '#e0561b'),
    avatarDataUri('CM', '#7c3aed'),
    avatarDataUri('TL', '#0e7490')
  ];

  onMount(() => loadPrototypeScripts(['/home/branded-academies.js', '/home/stories.js', '/home/flow.js']));
</script>

<PrototypeHead />

<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="m-nw" viewBox="0 0 24 24">
    <path d="M12 1.5l2.7 7.8L22.5 12l-7.8 2.7L12 22.5l-2.7-7.8L1.5 12l7.8-2.7z" />
  </symbol>
  <symbol id="m-fl" viewBox="0 0 24 24"><path d="M3 4h18v4H3zM3 10h12v4H3zM3 16h7v4H3z" /></symbol>
  <symbol id="m-pk" viewBox="0 0 24 24"><path d="M1.5 20L9 6.5l4.2 7.3 2.6-4.3L22.5 20z" /></symbol>
  <symbol id="m-bl" viewBox="0 0 24 24">
    <circle cx="12" cy="6.6" r="5" />
    <circle cx="12" cy="17.4" r="5" />
    <circle cx="6.6" cy="12" r="5" />
    <circle cx="17.4" cy="12" r="5" />
  </symbol>
  <symbol id="m-ko" viewBox="0 0 24 24"><path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z" /></symbol>
  <symbol id="m-lu" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20zM12 5.5a6.5 6.5 0 0 1 0 13z" /></symbol>
</svg>

<main id="top" class="ba">
  <section class="ba-hero" id="hero" aria-labelledby="ba-title">
    <div class="ba-panel">
      <div class="ba-top">
        <h1 class="ba-title" id="ba-title">
          <span class="ln"><span>{$t('branded_page.hero.title_line1')}</span></span>
          <span class="ln">
            <span class="tone">{$t('branded_page.hero.title_line2')}</span>
            <span class="ba-badge" aria-hidden="true" hidden><svg viewBox="0 0 24 24"><use href="#m-nw" /></svg></span>
          </span>
        </h1>
        <div class="ba-side">
          <p>{$t('branded_page.hero.sub')}</p>
          <span class="ba-tag">{$t('branded_page.hero.tag')}</span>
          <div class="ba-ctas">
            <Button href="/signup" variant="default" size="lg" style="color: white;">{$t('nav.start_free')}</Button>
            <Button href="#customise" variant="outline" size="lg">
              {$t('branded_page.hero.cta_secondary')} <span aria-hidden="true">↓</span>
            </Button>
          </div>
          <p class="ba-note">{$t('branded_page.hero.note')}</p>
        </div>
      </div>

      <div class="ba-stage" id="stage">
        <div class="ba-image-strip" aria-label={$t('branded_page.hero.strip_aria')}>
          <div class="ba-image-track">
            {#each [...HERO_IMAGES, ...HERO_IMAGES] as image, index (index)}
              <figure class="ba-image-card" aria-hidden={index >= HERO_IMAGES.length}>
                <img src={image.src} alt="" loading={index < 3 ? 'eager' : 'lazy'} draggable="false" />
              </figure>
            {/each}
          </div>
        </div>

        <div class="ba-legacy" hidden aria-hidden="true">
          <span id="t-use"></span><span id="t-dom"></span><span id="t-tag"></span>
          <span id="t-use2"></span><span id="t-dom2"></span><span id="t-tag2"></span>
          <svg><use class="t-mark" href="#m-nw" /></svg>
          <canvas id="wave"></canvas>
        </div>

        <div class="st-picks" id="st-picks" hidden role="group" aria-label={$t('branded_page.hero.try_brand')}>
          <span class="st-picks-k">{$t('branded_page.hero.try_brand')}</span>
          <div class="st-picks-row" id="st-picks-row"></div>
        </div>
      </div>

      <CompaniesStrip />
    </div>

    <div class="ba-cap" id="ba-cap">
      <div class="ba-cap-l">
        <span class="ba-count" id="cap-count">01 / 05</span>
        <span class="ba-use" id="cap-use">{$t('branded_page.caption.use')}</span>
      </div>
      <div class="ba-cap-m" aria-live="polite">
        <p class="ba-cap-h"><b id="cap-name">NovaTech</b> <span id="cap-domain">learn.novatech.vn</span></p>
        <p class="ba-cap-t" id="cap-text"></p>
        <ul class="ba-chips" id="cap-chips"></ul>
      </div>
      <div class="ba-cap-r">
        <button class="ba-arrow" type="button" id="reel-prev" aria-label={$t('branded_page.caption.prev')}>
          <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <button class="ba-arrow" type="button" id="reel-next" aria-label={$t('branded_page.caption.next')}>
          <svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </div>
  </section>

  <section class="fc-sec" id="customise" aria-label={$t('branded_page.section_aria')}>
    <article class="fc" data-rv>
      <div class="fc-media" id="fc-brand" style="--acc:#0542cc">
        <img class="fc-bg" src="/home/images/plugin-style.jpg" alt="" />
        <div class="fc-g fc-acad">
          <span class="fc-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#m-nw" /></svg></span>
          <p>
            <b>{$t('branded_page.card1.mock_name')}</b>
            <span>
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <rect x="2.5" y="5.5" width="7" height="5" rx="1.2" />
                <path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" />
              </svg>
              learn.brand.vn
            </span>
          </p>
          <i class="fc-live">{$t('branded_page.card1.live')}</i>
        </div>
        <div class="fc-g fc-pick">
          <span class="fc-pick-l">{$t('branded_page.card1.color_label')}</span>
          <div class="fc-sw" id="fc-sw">
            <button type="button" class="on" data-c="#0542cc" style="--c:#0542cc" aria-label="Blue"></button>
            <button type="button" data-c="#0f8a5f" style="--c:#0f8a5f" aria-label="Green"></button>
            <button type="button" data-c="#e0561b" style="--c:#e0561b" aria-label="Orange"></button>
            <button type="button" data-c="#7c3aed" style="--c:#7c3aed" aria-label="Violet"></button>
          </div>
          <code id="fc-hex">#0542CC</code>
        </div>
      </div>
      <div class="fc-body">
        <span class="fc-pill fc-pill-blue">{$t('branded_page.card1.pill')}</span>
        <h3 class="fc-h">{$t('branded_page.card1.title')}</h3>
        <p class="fc-p">{$t('branded_page.card1.desc')}</p>
        <div class="fc-feat">
          <span class="fc-feat-l">{$t('use_cases.features_label')}</span>
          <ul>
            <li>{$t('branded_page.card1.f1')}</li>
            <li>{$t('branded_page.card1.f2')}</li>
            <li>{$t('branded_page.card1.f3')}</li>
            <li>{$t('branded_page.card1.f4')}</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="fc fc-rev" id="create" data-rv>
      <div class="fc-media" id="fc-feed-card">
        <img class="fc-bg" src="/home/images/hero-boardroom.jpg" alt="" />
        <div class="gc-feed" id="gc-feed" aria-hidden="true">
          <div class="gc-n">
            <img src={feedAvatars[0]} alt="" />
            <p><b>{$t('branded_page.card2.n1_title')}</b><span>{$t('branded_page.card2.n1_sub')}</span></p>
            <em>{$t('branded_page.card2.t_now')}</em>
          </div>
          <div class="gc-n">
            <img src={feedAvatars[1]} alt="" />
            <p><b>{$t('branded_page.card2.n2_title')}</b><span>{$t('branded_page.card2.n2_sub')}</span></p>
            <em>2m</em>
          </div>
          <div class="gc-n">
            <img src={feedAvatars[2]} alt="" />
            <p><b>{$t('branded_page.card2.n3_title')}</b><span>{$t('branded_page.card2.n3_sub')}</span></p>
            <em>5m</em>
          </div>
          <div class="gc-n">
            <img src={feedAvatars[3]} alt="" />
            <p><b>{$t('branded_page.card2.n4_title')}</b><span>{$t('branded_page.card2.n4_sub')}</span></p>
            <em>8m</em>
          </div>
          <div class="gc-n">
            <img src={feedAvatars[4]} alt="" />
            <p><b>{$t('branded_page.card2.n5_title')}</b><span>{$t('branded_page.card2.n5_sub')}</span></p>
            <em>11m</em>
          </div>
        </div>
      </div>
      <div class="fc-body">
        <span class="fc-pill fc-pill-green">{$t('branded_page.card2.pill')}</span>
        <h3 class="fc-h">{$t('branded_page.card2.title')}</h3>
        <p class="fc-p">{$t('branded_page.card2.desc')}</p>
        <div class="fc-feat">
          <span class="fc-feat-l">{$t('use_cases.features_label')}</span>
          <ul>
            <li>{$t('branded_page.card2.f1')}</li>
            <li>{$t('branded_page.card2.f2')}</li>
            <li>{$t('branded_page.card2.f3')}</li>
            <li>{$t('branded_page.card2.f4')}</li>
          </ul>
        </div>
        <a class="fc-btn" href="/signup">
          <span>{$t('nav.start_free')}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
      </div>
    </article>
  </section>

  <StoryCarousel />

  <CtaSection />
</main>
