<script lang="ts">
  import { onMount } from 'svelte';
  import { t } from '$lib/i18n';
  import PrototypeHead from '$lib/components/homepage/prototype-head.svelte';
  import StoryCarousel from '$lib/components/homepage/story-carousel.svelte';
  import CtaSection from '$lib/components/homepage/cta-section.svelte';
  import CompaniesStrip from '$lib/components/homepage/companies-strip.svelte';
  import { loadPrototypeScripts } from '$lib/utils/load-prototype-scripts';

  onMount(() => loadPrototypeScripts(['/home/kit.js', '/home/stories.js', '/home/flow.js']));
</script>

<PrototypeHead />

<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="m-nw" viewBox="0 0 24 24">
    <path d="M12 1.5l2.7 7.8L22.5 12l-7.8 2.7L12 22.5l-2.7-7.8L1.5 12l7.8-2.7z" />
  </symbol>
</svg>

<main id="top" class="kit">
  <section class="hx-float" data-hero aria-labelledby="hero-title">
    <div class="kfloat">
      <div class="float-copy">
        <span class="k-pill k-fade" style="--d:0">
          <b>{$t('plugins_page.hero.pill_label')}</b>{$t('plugins_page.hero.pill_text')}
        </span>
        <h1 class="k-title" id="hero-title">
          <span class="ln"><span>{$t('plugins_page.hero.title_line1')}</span></span>
          <span class="ln"><span><span class="tone">{$t('plugins_page.hero.title_line2')}</span></span></span>
        </h1>
        <p class="k-sub k-fade" style="--d:1">{$t('plugins_page.hero.sub')}</p>
        <div class="k-ctas k-fade" style="--d:2">
          <a class="btn btn-blue btn-lg" href="#capabilities">{$t('plugins_page.hero.cta')}</a>
        </div>
      </div>
      <div class="float-stage" data-mouse>
        <div class="fl-card fl-url" style="--dp:6px">
          <svg viewBox="0 0 16 16">
            <rect x="3" y="7" width="10" height="7" rx="1.6" />
            <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
          </svg>
          <span data-type="academy.brand.vn/courses|help.brand.vn/learn|docs.brand.vn/training"></span>
          <i aria-hidden="true"></i>
        </div>
        <div class="fl-card fl-widget" style="--d:1;--dp:12px">
          <h4><svg viewBox="0 0 24 24"><use href="#m-nw" /></svg>{$t('plugins_page.widget.title')}</h4>
          <div class="fl-tabs" role="tablist" aria-label={$t('plugins_page.widget.tabs_aria')}>
            <button type="button" class="on" data-l="grid">{$t('plugins_page.widget.tab_grid')}</button>
            <button type="button" data-l="list">{$t('plugins_page.widget.tab_list')}</button>
            <button type="button" data-l="spot">{$t('plugins_page.widget.tab_spot')}</button>
          </div>
          <div class="fl-prev" data-l="grid">
            <div class="fl-course">
              <i style="--c:#cfe0ff"></i>
              <p><b>{$t('plugins_page.widget.c1_title')}</b><span>{$t('plugins_page.widget.c1_meta')}</span></p>
            </div>
            <div class="fl-course">
              <i style="--c:#ffe1cc"></i>
              <p><b>{$t('plugins_page.widget.c2_title')}</b><span>{$t('plugins_page.widget.c2_meta')}</span></p>
            </div>
            <div class="fl-course">
              <i style="--c:#d6f5e3"></i>
              <p><b>{$t('plugins_page.widget.c3_title')}</b><span>{$t('plugins_page.widget.c3_meta')}</span></p>
            </div>
            <div class="fl-course">
              <i style="--c:#ece3ff"></i>
              <p><b>{$t('plugins_page.widget.c4_title')}</b><span>{$t('plugins_page.widget.c4_meta')}</span></p>
            </div>
          </div>
        </div>
        <div class="fl-card fl-code md:block" style="--dp:16px">
          <h4>{$t('plugins_page.widget.embed_heading')}</h4>
          <pre>&lt;div data-cio-widget="course-widget"
  data-widget-key=<em>"wgt_…"</em>&gt;&lt;/div&gt;
&lt;script async type="module"
  src=<em>"https://embed.classroom.io.vn/course-widget"</em>&gt;&lt;/script&gt;</pre>
          <button class="fl-copy" type="button">
            <svg viewBox="0 0 24 24">
              <rect x="8" y="8" width="12" height="12" rx="2" />
              <path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" />
            </svg>
            <span class="text-xs">{$t('plugins_page.widget.copy_code')}</span>
          </button>
        </div>
      </div>
    </div>
  </section>

  <CompaniesStrip />

  <section class="fc-sec" id="capabilities" aria-label={$t('plugins_page.cap_aria')}>
    <article class="fc" data-rv>
      <div class="fc-media" style="--op:50% 40%">
        <img class="fc-bg" src="/home/images/workshop.jpg" alt="" />
        <div class="g g-bot g-solid">
          <div class="g-head">
            <b>{$t('plugins_page.card1.mock_head')}</b><span>{$t('plugins_page.card1.mock_count')}</span>
          </div>
          <div class="g-list" data-tick>
            <div class="g-li done">
              <i class="tick"></i><span>{$t('plugins_page.card1.item1')}</span><em class="blue"
                >{$t('plugins_page.card1.status')}</em
              >
            </div>
            <div class="g-li">
              <i class="tick"></i><span>REST API</span><em class="blue">{$t('plugins_page.card1.status')}</em>
            </div>
            <div class="g-li">
              <i class="tick"></i><span>Webhooks</span><em class="blue">{$t('plugins_page.card1.status')}</em>
            </div>
            <div class="g-li">
              <i class="tick"></i><span>{$t('plugins_page.card1.item4')}</span><em class="blue"
                >{$t('plugins_page.card1.status')}</em
              >
            </div>
          </div>
        </div>
      </div>
      <div class="fc-body">
        <span class="fc-pill">{$t('plugins_page.card1.pill')}</span>
        <h3 class="fc-h">{$t('plugins_page.card1.title')}</h3>
        <p class="fc-p">{$t('plugins_page.card1.desc')}</p>
      </div>
    </article>

    <article class="fc fc-rev" data-rv>
      <div class="fc-media" style="--op:50% 40%">
        <img
          class="fc-bg"
          src="https://images.unsplash.com/photo-1730382625230-3756013c515c?auto=format&fit=crop&w=1400&q=72"
          alt=""
        />
        <div class="g g-bot g-solid">
          <div class="g-head">
            <b>{$t('plugins_page.card2.mock_head')}</b><span>{$t('plugins_page.card2.mock_sub')}</span>
          </div>
          <div class="g-list" data-tick>
            <div class="g-li done">
              <i class="tick"></i><span>{$t('plugins_page.card2.item1')}</span><em class="blue"
                >{$t('plugins_page.card2.status')}</em
              >
            </div>
          </div>
        </div>
      </div>
      <div class="fc-body">
        <span class="fc-pill green">{$t('plugins_page.card2.pill')}</span>
        <h3 class="fc-h">{$t('plugins_page.card2.title')}</h3>
        <p class="fc-p">{$t('plugins_page.card2.desc')}</p>
      </div>
    </article>

    <article class="fc" data-rv>
      <div class="fc-media" style="--op:50% 40%">
        <img class="fc-bg" src="/home/images/onboarding.jpg" alt="" />
        <div class="g g-bot g-solid">
          <div class="g-head"><b>{$t('plugins_page.card3.mock_head')}</b><span>200 OK</span></div>
          <div class="g-code">
            <pre><u>POST</u> https://hooks.zapier.com/academy
&#123;
  "type": <em>"course.completed"</em>,
  "data": &#123; "course": &#123; "title": <em>"Onboarding 101"</em> &#125; &#125;
&#125;</pre>
          </div>
        </div>
      </div>
      <div class="fc-body">
        <span class="fc-pill violet">{$t('plugins_page.card3.pill')}</span>
        <h3 class="fc-h">{$t('plugins_page.card3.title')}</h3>
        <p class="fc-p">{$t('plugins_page.card3.desc')}</p>
      </div>
    </article>
  </section>

  <StoryCarousel />

  <CtaSection />
</main>
