<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/state';
  import { PRODUCT_ROOT_DOMAIN, PRODUCT_URLS } from '@cio/utils/constants';
  import { DEFAULT_LOCALE, pathInLocale, t, type Locale } from '$lib/i18n';
  import PrototypeHead from '$lib/components/homepage/prototype-head.svelte';
  import FaqSection from '$lib/components/homepage/faq-section.svelte';
  import StoryCarousel from '$lib/components/homepage/story-carousel.svelte';
  import CtaSection from '$lib/components/homepage/cta-section.svelte';
  import CompaniesStrip from '$lib/components/homepage/companies-strip.svelte';
  import { avatarDataUri } from '$lib/utils/avatar';
  import { loadPrototypeScripts } from '$lib/utils/load-prototype-scripts';

  let locale = $derived((page.data.locale ?? DEFAULT_LOCALE) as Locale);

  const proofAvatars = [avatarDataUri('CH', '#0542cc'), avatarDataUri('VN', '#0f8a5f'), avatarDataUri('ED', '#e0561b')];

  onMount(() => loadPrototypeScripts(['/home/about.js', '/home/stories.js', '/home/flow.js']));
</script>

<PrototypeHead />

<main id="top" class="ab">
  <section class="ph" id="ph" aria-labelledby="ab-title">
    <div class="ph-copy">
      <span class="ph-proof">
        <span class="ph-faces" aria-hidden="true">
          <img src={proofAvatars[0]} alt="" /><img src={proofAvatars[1]} alt="" /><img src={proofAvatars[2]} alt="" />
        </span>
        {$t('about_page.hero.proof')}
      </span>
      <h1 class="ph-title" id="ab-title">
        <span class="ph-line"><span class="ph-in">{$t('about_page.hero.title_line1')}</span></span>
        <span class="ph-line ph-mark">
          <span class="ph-in">
            {$t('about_page.hero.title_line2')}
            <svg class="ph-swash" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength="1" d="M4 19C70 7 180 2 296 13" />
            </svg>
          </span>
        </span>
      </h1>
      <p class="ph-lede">{$t('about_page.hero.lede')}</p>
      <div class="ph-cta">
        <a class="btn btn-blue btn-lg" href="/signup">{$t('nav.start_free')}</a>
        <a class="btn btn-line btn-lg" href="/changelog">{$t('about_page.hero.cta_secondary')}</a>
      </div>
    </div>

    <div class="ph-banner">
      <svg class="ph-curve" viewBox="0 0 1400 600" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength="1" d="M-10 470C180 610 420 600 620 420S1080 40 1410 150" />
      </svg>
      <div class="ph-photos">
        <img class="on" src="/home/images/workshop.jpg" alt="" aria-hidden="true" />
        <img src="/home/images/hero-boardroom.jpg" alt="" aria-hidden="true" />
        <img src="/home/images/onboarding.jpg" alt="" aria-hidden="true" />
        <span class="ph-shade" aria-hidden="true"></span>
        <div class="ph-meter" aria-hidden="true"><span class="ph-now">01</span><i><b></b></i><span>03</span></div>
        <div class="ph-ask" aria-hidden="true">
          <svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5" /><path d="m10.5 10.5 3 3" /></svg>
          <span class="ph-typed"></span>
          <i class="ph-caret"></i>
          <span class="ph-send"><svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
        </div>
        <div class="ph-tabs" aria-label={$t('about_page.hero.tabs_aria')}>
          <button class="ph-tab on" type="button" aria-pressed="true" data-ask={$t('about_page.hero.ask1')}>
            <span class="ph-k">{$t('about_page.hero.tab1')}</span><i></i>
          </button>
          <button class="ph-tab" type="button" aria-pressed="false" data-ask={$t('about_page.hero.ask2')}>
            <span class="ph-k">{$t('about_page.hero.tab2')}</span><i></i>
          </button>
          <button class="ph-tab" type="button" aria-pressed="false" data-ask={$t('about_page.hero.ask3')}>
            <span class="ph-k">{$t('about_page.hero.tab3')}</span><i></i>
          </button>
        </div>
      </div>

      <div class="ph-float ph-float-l" aria-hidden="true">
        <div class="ph-fc on" data-slide="0">
          <span class="ph-ic">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3Z" />
            </svg>
          </span>
          <b>{$t('about_page.hero.fl1_title')}</b>
          <p>{$t('about_page.hero.fl1_desc')}</p>
        </div>
        <div class="ph-fc" data-slide="1">
          <span class="ph-ic">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="9" r="5" />
              <path d="m9 13.5-1.5 7L12 18l4.5 2.5-1.5-7" />
            </svg>
          </span>
          <b>{$t('about_page.hero.fl2_title')}</b>
          <p>{$t('about_page.hero.fl2_desc')}</p>
        </div>
        <div class="ph-fc" data-slide="2">
          <span class="ph-ic">
            <svg viewBox="0 0 24 24">
              <path d="M4 7h16M4 12h10M4 17h7" />
              <path d="m15 17 2 2 4-4" />
            </svg>
          </span>
          <b>{$t('about_page.hero.fl3_title')}</b>
          <p>{$t('about_page.hero.fl3_desc')}</p>
        </div>
      </div>

      <div class="ph-float ph-float-r" aria-hidden="true">
        <div class="ph-fc on" data-slide="0">
          <span class="ph-eyebrow">{$t('about_page.hero.fr1_eyebrow')}</span>
          <b>{$t('about_page.hero.fr1_title')}</b>
          <span class="ph-meta">{$t('about_page.hero.fr1_meta')}</span>
          <span class="ph-row">
            <span class="ph-chip">Video</span><span class="ph-chip">Quiz</span><span class="ph-chip">+4</span>
          </span>
        </div>
        <div class="ph-fc" data-slide="1">
          <span class="ph-eyebrow">{$t('about_page.hero.fr2_eyebrow')}</span>
          <b>{$t('about_page.hero.fr2_title')}</b>
          <span class="ph-meta">{$t('about_page.hero.fr2_meta')}</span>
          <span class="ph-bar"><i style="--w:92%"></i></span>
        </div>
        <div class="ph-fc" data-slide="2">
          <span class="ph-eyebrow">{$t('about_page.hero.fr3_eyebrow')}</span>
          <b>{$t('about_page.hero.fr3_title')}</b>
          <span class="ph-list">
            <span>{$t('about_page.hero.fr3_i1')}</span>
            <span>{$t('about_page.hero.fr3_i2')}</span>
            <span>{$t('about_page.hero.fr3_i3')}</span>
          </span>
        </div>
      </div>
    </div>
  </section>

  <CompaniesStrip />

  <section
    class="mx-auto mb-3 max-w-[var(--max)] rounded-[var(--radius)] px-14 py-[88px] max-[960px]:px-7 max-[960px]:py-16 max-sm:px-4 max-sm:py-14"
    id="mission"
    aria-labelledby="mv-title"
  >
    <div class="mv-head mb-12 text-center">
      <h2 class="h2 mx-auto" id="mv-title" data-split>
        {$t('about_page.mission.heading_lead')} <span class="tone">{$t('about_page.mission.heading_tone')}</span>
      </h2>
      <p class="sub mx-auto mt-4 max-w-[52ch] text-[16.5px] text-[--muted]" data-in>
        {$t('about_page.mission.sub')}
      </p>
    </div>
    <div class="bn" id="bento">
      <article class="bn-card bn-mission" data-in style="--d:0s">
        <span class="bn-media"><img src="/home/images/onboarding.jpg" alt="" /></span>
        <span class="bn-site">{PRODUCT_ROOT_DOMAIN}</span>
        <div class="bn-foot">
          <span class="bn-label">{$t('about_page.mission.card1_label')}</span>
          <p class="bn-say" data-split>{$t('about_page.mission.card1_say')}</p>
        </div>
      </article>

      <article class="bn-card bn-vision" data-in style="--d:.1s">
        <span class="bn-media bn-duo"><img src="/home/images/plugin-pick.jpg" alt="" /></span>
        <span class="bn-media bn-lens" aria-hidden="true"><img src="/home/images/plugin-pick.jpg" alt="" /></span>
        <span class="bn-label bn-label-top">{$t('about_page.mission.card2_label')}</span>
        <div class="bn-prompt" aria-hidden="true">
          <div class="bn-ask">
            <i class="bn-spark"><img src="/logo.svg" alt="" /></i>
            <span>
              <small>{$t('about_page.mission.want_to')}</small>
              <b><span id="bn-typed">{$t('about_page.mission.opt1')}</span><em class="bn-caret"></em></b>
            </span>
          </div>
          <ul class="bn-opts" id="bn-opts">
            <li>{$t('about_page.mission.opt1')}</li>
            <li>{$t('about_page.mission.opt2')}</li>
            <li>{$t('about_page.mission.opt3')}</li>
            <li>{$t('about_page.mission.opt4')}</li>
          </ul>
        </div>
        <p class="bn-say bn-say-sm" data-split>{$t('about_page.mission.card2_say')}</p>
      </article>

      <a class="bn-card bn-open" href={pathInLocale('/automation', locale)} data-in style="--d:.2s">
        <span class="bn-site">{$t('about_page.mission.card3_label')}</span>
        <svg class="bn-graph" viewBox="0 0 160 60" aria-hidden="true">
          <path d="M4 44H156M40 44C56 44 56 16 72 16H120C136 16 136 44 152 44" />
          <circle cx="4" cy="44" r="4" />
          <circle cx="40" cy="44" r="4" />
          <circle cx="72" cy="16" r="4" />
          <circle cx="104" cy="16" r="4" />
          <circle cx="104" cy="44" r="4" />
          <circle cx="152" cy="44" r="5" />
        </svg>
        <b class="bn-big" id="bn-big" aria-label="MCP">MCP</b>
        <p>{$t('about_page.mission.card3_desc')}</p>
        <span class="bn-go">
          <span class="sr">{$t('about_page.mission.card3_sr')}</span>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path
              d="M3 8h10M9 4l4 4-4 4"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </span>
      </a>

      <article class="bn-card bn-mark" data-in style="--d:.3s">
        <svg class="bn-scribble" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path
            pathLength="1"
            d="M-20 60C60-10 120 120 70 150S-10 120 40 80 200 20 230 110 160 220 140 170 260 60 330 120 300 260 260 220 360 140 430 190"
          />
          <path
            pathLength="1"
            d="M-30 235C40 160 110 300 60 290S20 210 100 200 220 300 240 240 180 160 230 150 360 260 340 290 300 200 430 215"
          />
          <path
            pathLength="1"
            d="M120-20C100 60 200 40 180 90S100 110 130 70 280-10 300 60 240 120 270 90 400 40 420 80"
          />
        </svg>
        <span class="bn-logo"><img src="/logo.svg" alt="" />ClassroomHub</span>
      </article>
    </div>
  </section>

  <section
    class="mx-auto max-w-[var(--max)] px-14 pt-[104px] max-[960px]:px-7 max-[960px]:pt-20 max-sm:px-2 max-sm:pt-16"
    id="who-we-are"
    aria-labelledby="who-title"
  >
    <div class="wwa" id="wwa" data-in>
      <i class="wwa-glow" aria-hidden="true"></i>
      <div class="wwa-grid" aria-hidden="true">
        <i class="wwa-c wwa-ic a" data-ic="play">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path class="wwa-anim" d="M10 8.5v7l5.5-3.5z" />
          </svg>
          <small>{$t('about_page.wwa.tile_video')}</small>
        </i>
        <i class="wwa-c wwa-p" data-k="0"><img src="/home/images/workshop.jpg" alt="" /></i>
        <span class="wwa-pill" data-k="0">
          <b>B2B</b>
          <i class="wwa-arrow"><svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" /></svg></i>
        </span>
        <i class="wwa-c wwa-ic" data-ic="book">
          <svg viewBox="0 0 24 24">
            <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5z" />
            <path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5z" />
            <path class="wwa-anim" d="M13 4h5.5A1.5 1.5 0 0 1 20 5.5V19" />
          </svg>
          <small>{$t('about_page.wwa.tile_courses')}</small>
        </i>
        <i class="wwa-c wwa-ic a" data-ic="award">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="9" r="5.5" />
            <path d="M8.5 13.5 7 21l5-2.5 5 2.5-1.5-7.5" />
            <path class="wwa-anim" d="m10 9 1.5 1.5L14.5 7.5" />
          </svg>
          <small>{$t('about_page.wwa.tile_certs')}</small>
        </i>
        <i class="wwa-c wwa-ic" data-ic="chart">
          <svg viewBox="0 0 24 24">
            <path d="M4 20h16" />
            <path class="wwa-bar1" d="M7 17v-5" />
            <path class="wwa-bar2" d="M12 17V7" />
            <path class="wwa-bar3" d="M17 17v-8" />
          </svg>
          <small>{$t('about_page.wwa.tile_analytics')}</small>
        </i>
        <i class="wwa-c wwa-ic" data-ic="spark">
          <svg viewBox="0 0 24 24">
            <path class="wwa-anim" d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
            <path d="M19 15.5l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6z" />
          </svg>
          <small>{$t('about_page.wwa.tile_ai')}</small>
        </i>
        <i class="wwa-c wwa-p" data-k="1"><img src="/home/images/plugin-publish.jpg" alt="" /></i>
        <span class="wwa-pill" data-k="1">
          <b>{$t('about_page.wwa.pill_edu')}</b>
          <i class="wwa-arrow"><svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" /></svg></i>
        </span>
        <i class="wwa-c wwa-ic" data-ic="globe">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18" />
            <path
              class="wwa-anim"
              d="M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"
            />
          </svg>
          <small>{$t('about_page.wwa.tile_domain')}</small>
        </i>
        <i class="wwa-c wwa-ic" data-ic="chat">
          <svg viewBox="0 0 24 24">
            <path
              d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5z"
            />
            <circle class="wwa-dot1" cx="8.5" cy="10" r="1" />
            <circle class="wwa-dot2" cx="12" cy="10" r="1" />
            <circle class="wwa-dot3" cx="15.5" cy="10" r="1" />
          </svg>
          <small>{$t('about_page.wwa.tile_community')}</small>
        </i>
        <i class="wwa-c wwa-p" data-k="2"><img src="/home/images/analytics.jpg" alt="" /></i>
        <span class="wwa-pill" data-k="2">
          <b>{$t('about_page.wwa.pill_growth')}</b>
          <i class="wwa-arrow"><svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" /></svg></i>
        </span>
      </div>
      <div class="wwa-txt">
        <span class="wwa-eyebrow"><i></i>{$t('about_page.wwa.eyebrow')}</span>
        <h2 class="h2" id="who-title" data-split>{$t('about_page.wwa.heading')}</h2>
        <p class="wwa-lead">{$t('about_page.wwa.lead')}</p>
        <p class="wwa-more">{$t('about_page.wwa.more')}</p>
        <ul class="wwa-list">
          <li>
            <button class="wwa-row on" type="button" data-k="0" aria-expanded="true">
              <span class="wwa-num">01</span>
              <span class="wwa-body">
                <b>{$t('about_page.wwa.r1_title')}</b>
                <span class="wwa-desc"><span>{$t('about_page.wwa.r1_desc')}</span></span>
              </span>
              <i class="wwa-bar"></i>
            </button>
          </li>
          <li>
            <button class="wwa-row" type="button" data-k="1" aria-expanded="false">
              <span class="wwa-num">02</span>
              <span class="wwa-body">
                <b>{$t('about_page.wwa.r2_title')}</b>
                <span class="wwa-desc"><span>{$t('about_page.wwa.r2_desc')}</span></span>
              </span>
              <i class="wwa-bar"></i>
            </button>
          </li>
          <li>
            <button
              class="wwa-row align-start color-[inherit] relative flex cursor-pointer gap-[18px] border-none bg-none py-[16px] text-left font-[inherit] outline-none"
              type="button"
              data-k="2"
              aria-expanded="false"
            >
              <span class="wwa-num">03</span>
              <span class="wwa-body">
                <b>{$t('about_page.wwa.r3_title')}</b>
                <span class="wwa-desc"><span>{$t('about_page.wwa.r3_desc')}</span></span>
              </span>
              <i class="wwa-bar"></i>
            </button>
          </li>
        </ul>
        <dl class="wwa-facts">
          <div>
            <dt>{$t('about_page.wwa.f1_dt')}</dt>
            <dd>{$t('about_page.wwa.f1_dd')}</dd>
          </div>
          <div>
            <dt>{$t('about_page.wwa.f2_dt')}</dt>
            <dd>{$t('about_page.wwa.f2_dd')}</dd>
          </div>
          <div>
            <dt>{$t('about_page.wwa.f3_dt')}</dt>
            <dd>{$t('about_page.wwa.f3_dd')}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>

  <section
    class="mx-auto grid max-w-[var(--max)] grid-cols-[220px_1fr] gap-8 px-14 pt-[104px] max-[960px]:grid-cols-1 max-[960px]:gap-4 max-[960px]:px-7 max-[960px]:pt-20 max-sm:px-2 max-sm:pt-16"
    id="our-story"
    aria-labelledby="intro-title"
  >
    <span class="mt-2.5 mb-0 inline-flex items-center gap-2 self-start text-sm text-[--muted] max-[960px]:mt-0">
      <i class="inline-block h-[7px] w-[7px] rounded-full bg-[var(--ink)]"></i>{$t('about_page.story.eyebrow')}
    </span>
    <div>
      <h2 class="h2 text-[clamp(30px,3.4vw,44px)] text-[#0b1233]" id="intro-title" data-split>
        {$t('about_page.story.heading')}
      </h2>
      <p
        class="mt-0 max-w-[34ch] text-[clamp(22px,2.3vw,30px)] leading-[1.3] font-medium tracking-[-0.025em] text-[#0b1233]"
        data-in
      >
        {$t('about_page.story.lead')}
      </p>
      <div class="mt-6 grid max-w-[62ch] gap-3.5" data-in>
        <p class="m-0 text-base leading-[1.6] text-[--muted]">{$t('about_page.story.p1')}</p>
        <p class="m-0 text-base leading-[1.6] text-[--muted]">{$t('about_page.story.p2')}</p>
        <p class="m-0 text-base leading-[1.6] text-[--muted]">
          {$t('about_page.story.p3_lead')}
          <b class="font-medium text-[#0b1233]">{$t('about_page.story.p3_bold')}</b>
        </p>
      </div>
      <ul class="mt-12 grid list-none grid-cols-3 border-t border-[--line] p-0 max-[960px]:grid-cols-1" data-in>
        <li class="grid gap-1.5 pt-[22px] pr-5 max-[960px]:pb-5 max-sm:pr-3">
          <b class="text-[clamp(24px,2.4vw,32px)] leading-[1.1] font-medium tracking-[-0.03em] text-[#0542cc]">
            {$t('about_page.story.m1_title')}
          </b>
          <span class="text-[13.5px] text-[--muted]">{$t('about_page.story.m1_desc')}</span>
        </li>
        <li
          class="grid gap-1.5 border-l border-[--line] pt-[22px] pr-5 pl-5 max-[960px]:border-l-0 max-[960px]:pb-5 max-[960px]:pl-0 max-sm:pr-3"
        >
          <b class="text-[clamp(24px,2.4vw,32px)] leading-[1.1] font-medium tracking-[-0.03em] text-[#0542cc]">
            {$t('about_page.story.m2_title')}
          </b>
          <span class="text-[13.5px] text-[--muted]">{$t('about_page.story.m2_desc')}</span>
        </li>
        <li
          class="grid gap-1.5 border-l border-[--line] pt-[22px] pr-5 pl-5 max-[960px]:border-l-0 max-[960px]:pb-5 max-[960px]:pl-0 max-sm:pr-3"
        >
          <b class="text-[clamp(24px,2.4vw,32px)] leading-[1.1] font-medium tracking-[-0.03em] text-[#0542cc]">
            {$t('about_page.story.m3_title')}
          </b>
          <span class="text-[13.5px] text-[--muted]">{$t('about_page.story.m3_desc')}</span>
        </li>
      </ul>
    </div>
  </section>

  <section
    class="mx-auto max-w-[var(--max)] px-14 pt-[104px] max-[960px]:px-7 max-[960px]:pt-20 max-sm:px-2 max-sm:pt-16"
    id="what-we-do"
    aria-labelledby="does-title"
  >
    <div class="ab-head mb-12 text-center max-sm:mb-8">
      <h2 class="h2 ab-h mx-auto text-[clamp(30px,3.4vw,44px)] text-[#0b1233]" id="does-title" data-split>
        {$t('about_page.value.heading')}
      </h2>
      <p class="sub mx-auto mt-4 max-w-[52ch] text-[16.5px] text-[--muted]" data-in>
        {$t('about_page.value.sub')}
      </p>
    </div>
    <div class="vx" id="vx" data-in>
      <article class="vx-card vx-dark vx-create" style="--n:0">
        <i class="vx-glare" aria-hidden="true"></i>
        <span class="vx-dots" aria-hidden="true"></span>
        <header class="vx-bar">
          <span class="vx-mark">
            <svg viewBox="0 0 33 24" aria-hidden="true">
              <path
                d="M26.15 12.57a6.09 6.09 0 1 0 0-12.17 6.09 6.09 0 0 0 0 12.17ZM32.3 14.98v8.83H18.93V20.6c0-3.08 2.47-5.62 5.62-5.62h7.75ZM16.72.4v23.41H11.7c-3.21 0-6.15-1.34-8.29-3.41A11.7 11.7 0 0 1 11.7.4h5.02Z"
              />
            </svg>
          </span>
          <span class="vx-url">learn.brand.vn</span>
        </header>
        <h3 class="vx-title">
          <span class="vx-w">{$t('about_page.value.c1_w1')}</span>
          <span class="vx-w">{$t('about_page.value.c1_w2')}</span>
          <span class="vx-w vx-hi">{$t('about_page.value.c1_w3')}</span>
          <span class="vx-w vx-hi">{$t('about_page.value.c1_w4')}</span>
        </h3>
        <span class="vx-orb" aria-hidden="true">
          <i class="vx-ring"></i><i class="vx-ring vx-ring-2"></i>
          <svg class="vx-logo3d" viewBox="0 0 33 24">
            <defs>
              <linearGradient id="vx-g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#fff" />
                <stop offset=".55" stop-color="#f3f6ff" />
                <stop offset="1" stop-color="#cdd9f7" />
              </linearGradient>
              <linearGradient id="vx-gs" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="#fff" stop-opacity=".75" />
                <stop offset=".5" stop-color="#fff" stop-opacity="0" />
              </linearGradient>
            </defs>
            <path
              fill="url(#vx-g)"
              d="M26.15 12.57a6.09 6.09 0 1 0 0-12.17 6.09 6.09 0 0 0 0 12.17ZM32.3 14.98v8.83H18.93V20.6c0-3.08 2.47-5.62 5.62-5.62h7.75ZM16.72.4v23.41H11.7c-3.21 0-6.15-1.34-8.29-3.41A11.7 11.7 0 0 1 11.7.4h5.02Z"
            />
            <path
              fill="url(#vx-gs)"
              d="M26.15 12.57a6.09 6.09 0 1 0 0-12.17 6.09 6.09 0 0 0 0 12.17ZM32.3 14.98v8.83H18.93V20.6c0-3.08 2.47-5.62 5.62-5.62h7.75ZM16.72.4v23.41H11.7c-3.21 0-6.15-1.34-8.29-3.41A11.7 11.7 0 0 1 11.7.4h5.02Z"
            />
          </svg>
        </span>
        <a class="vx-cta" href="/signup">
          <span><small>{$t('about_page.value.c1_cta_small')}</small><b>{$t('nav.start_free')}</b></span>
          <i class="vx-go">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
          </i>
        </a>
      </article>

      <article class="vx-card vx-light vx-ask" style="--n:1">
        <i class="vx-glare" aria-hidden="true"></i>
        <header class="vx-bar">
          <span class="vx-mark vx-mark-solid">
            <svg viewBox="0 0 33 24" aria-hidden="true">
              <path
                d="M26.15 12.57a6.09 6.09 0 1 0 0-12.17 6.09 6.09 0 0 0 0 12.17ZM32.3 14.98v8.83H18.93V20.6c0-3.08 2.47-5.62 5.62-5.62h7.75ZM16.72.4v23.41H11.7c-3.21 0-6.15-1.34-8.29-3.41A11.7 11.7 0 0 1 11.7.4h5.02Z"
              />
            </svg>
          </span>
          <span class="vx-url">{PRODUCT_ROOT_DOMAIN}</span>
        </header>
        <figure class="vx-photo">
          <img src="/home/images/plugin-style.jpg" alt="" />
        </figure>
        <div class="vx-prompt">
          <i class="vx-spark" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
              <path d="M19 15l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6z" />
            </svg>
          </i>
          <span class="vx-q">
            <small>{$t('about_page.value.c2_ask_label')}</small>
            <b
              ><span class="vx-typed">{$t('about_page.value.c2_typed')}</span><i class="vx-caret" aria-hidden="true"
              ></i></b
            >
          </span>
          <span class="vx-reply" aria-hidden="true"><i></i><span>{$t('about_page.value.c2_reply')}</span></span>
          <button class="vx-send" type="button" aria-label={$t('about_page.value.c2_send_aria')}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4" /></svg>
          </button>
        </div>
        <p class="vx-copy">
          <span>{$t('about_page.value.c2_copy_lead')}</span>
          {$t('about_page.value.c2_copy_tail')}
        </p>
      </article>

      <article class="vx-card vx-dark vx-stats" style="--n:2">
        <i class="vx-glare" aria-hidden="true"></i>
        <svg class="vx-giant" viewBox="0 0 33 24" aria-hidden="true">
          <path
            d="M26.15 12.57a6.09 6.09 0 1 0 0-12.17 6.09 6.09 0 0 0 0 12.17ZM32.3 14.98v8.83H18.93V20.6c0-3.08 2.47-5.62 5.62-5.62h7.75ZM16.72.4v23.41H11.7c-3.21 0-6.15-1.34-8.29-3.41A11.7 11.7 0 0 1 11.7.4h5.02Z"
          />
        </svg>
        <header class="vx-bar">
          <span class="vx-mark">
            <svg viewBox="0 0 33 24" aria-hidden="true">
              <path
                d="M26.15 12.57a6.09 6.09 0 1 0 0-12.17 6.09 6.09 0 0 0 0 12.17ZM32.3 14.98v8.83H18.93V20.6c0-3.08 2.47-5.62 5.62-5.62h7.75ZM16.72.4v23.41H11.7c-3.21 0-6.15-1.34-8.29-3.41A11.7 11.7 0 0 1 11.7.4h5.02Z"
              />
            </svg>
          </span>
          <span class="vx-url">{$t('about_page.value.c3_url')}</span>
        </header>
        <div class="vx-stat" aria-live="polite">
          <button class="vx-arrow" type="button" data-step="-1" aria-label={$t('about_page.value.prev_metric')}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" /></svg>
          </button>
          <span class="vx-metric">
            <small class="vx-label">{$t('about_page.value.c3_label')}</small><b class="vx-val">68%</b>
          </span>
          <button class="vx-arrow" type="button" data-step="1" aria-label={$t('about_page.value.next_metric')}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 10l4-4 4 4" /></svg>
          </button>
        </div>
        <span class="vx-word" aria-label="ClassroomHub">
          <i>C</i><i>l</i><i>a</i><i>s</i><i>s</i><i>r</i><i>o</i><i>o</i><i>m</i><i>H</i><i>u</i><i>b</i>
        </span>
      </article>
    </div>
  </section>

  <section
    class="mx-auto max-w-[var(--max)] px-14 pt-[104px] max-[960px]:px-7 max-[960px]:pt-20 max-sm:px-2 max-sm:pt-16"
    id="different"
    aria-labelledby="diff-title"
  >
    <div class="ab-head mb-12 text-center max-sm:mb-8">
      <span
        class="ab-pill mb-[18px] inline-flex h-[26px] items-center rounded-full border border-[--line-2] bg-white px-[11px] text-[12.5px] font-medium text-[--muted]"
        data-in
      >
        {$t('about_page.diff.pill')}
      </span>
      <h2 class="h2 ab-h mx-auto text-[clamp(30px,3.4vw,44px)] text-[#0b1233]" id="diff-title" data-split>
        {$t('about_page.diff.heading')}
      </h2>
    </div>
    <div class="df grid grid-cols-3 gap-3 max-[960px]:grid-cols-2 max-sm:grid-cols-1">
      <a
        class="ab-c df-card df-open relative col-span-2 flex min-h-[400px] flex-col justify-between overflow-hidden rounded-[var(--radius)] bg-[#0b1233] p-6 text-white max-[960px]:col-span-full max-sm:min-h-[380px]"
        href={pathInLocale('/branded-academies', locale)}
        data-in
        style="--d:0s"
      >
        <img
          class="absolute inset-0 h-full w-full object-cover object-[center_36%]"
          src="/home/images/plugin-style.jpg"
          alt=""
        />
        <span class="relative z-[2] mb-5 flex items-center justify-between">
          <span
            class="inline-flex h-[26px] items-center rounded-full border border-white/[0.22] bg-white/[0.14] px-[11px] text-[12.5px] font-medium text-white"
          >
            {$t('about_page.diff.d1_pill')}
          </span>
          <span class="ab-go grid h-[30px] w-[30px] place-items-center rounded-full bg-white text-[#0b1233]">
            <svg class="h-3.5 w-3.5" viewBox="0 0 16 16" aria-hidden="true">
              <path
                d="M3 8h10M9 4l4 4-4 4"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
        </span>
        <span class="df-foot relative z-[2] max-w-[520px]">
          <h3 class="m-0 text-[22px] leading-[1.25] font-medium tracking-[-0.02em] text-white">
            {$t('about_page.diff.d1_title')}
          </h3>
          <p class="mt-2.5 text-[14.5px] leading-[1.55] text-white/[0.82]">{$t('about_page.diff.d1_desc')}</p>
        </span>
      </a>

      <a
        class="ab-c df-card df-blue relative flex min-h-[400px] flex-col overflow-hidden rounded-[var(--radius)] bg-[--blue] p-6 text-white max-sm:min-h-0"
        href={pathInLocale('/pricing', locale)}
        data-in
        style="--d:.08s"
      >
        <span class="relative z-[2] mb-5 flex items-center justify-between">
          <span
            class="inline-flex h-[26px] items-center rounded-full border border-white/[0.22] bg-white/[0.14] px-[11px] text-[12.5px] font-medium text-white"
          >
            {$t('about_page.diff.d2_pill')}
          </span>
          <span class="ab-go grid h-[30px] w-[30px] place-items-center rounded-full bg-white text-[#0b1233]">
            <svg class="h-3.5 w-3.5" viewBox="0 0 16 16" aria-hidden="true">
              <path
                d="M3 8h10M9 4l4 4-4 4"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
        </span>
        <h3 class="m-0 text-[18px] leading-[1.25] font-medium tracking-[-0.02em] text-white">
          {$t('about_page.diff.d2_title')}
        </h3>
        <p class="mt-2.5 mb-6 text-[14.5px] leading-[1.55] text-white/80">{$t('about_page.diff.d2_desc')}</p>
        <span class="df-pic df-group relative mt-auto h-[200px] overflow-hidden rounded-[var(--radius)]">
          <img
            class="absolute inset-0 h-full w-full scale-[1.14] object-cover object-[60%_35%]"
            src="/home/images/hero-boardroom.jpg"
            alt=""
          />
        </span>
      </a>

      <article
        class="ab-c df-card relative flex min-h-[400px] flex-col overflow-hidden rounded-[var(--radius)] bg-[--panel] p-6 text-[#0b1233] max-sm:min-h-0"
        data-in
        style="--d:.16s"
      >
        <span class="relative z-[2] mb-5 flex items-center justify-between">
          <span
            class="inline-flex h-[26px] items-center rounded-full border border-[--line-2] bg-white px-[11px] text-[12.5px] font-medium text-[--muted]"
          >
            {$t('about_page.diff.d3_pill')}
          </span>
        </span>
        <h3 class="m-0 text-[18px] leading-[1.25] font-medium tracking-[-0.02em]">{$t('about_page.diff.d3_title')}</h3>
        <p class="mt-2.5 mb-6 text-[14.5px] leading-[1.55] text-[--muted]">{$t('about_page.diff.d3_desc')}</p>
        <span
          class="df-pic df-dev relative mt-auto min-h-[210px] flex-1 overflow-hidden rounded-[var(--radius)] bg-[#4f86ff] max-sm:min-h-[240px]"
        >
          <img
            class="absolute inset-0 h-full w-full object-cover object-[60%_35%] mix-blend-multiply brightness-[1.2] contrast-[1.1] grayscale"
            src="/home/images/workshop.jpg"
            alt=""
          />
          <span class="df-stack absolute right-2.5 bottom-2.5 left-2.5 z-[2] flex flex-wrap gap-1.5">
            <i
              class="rounded-[10px] bg-[#0542cc] px-2.5 py-[7px] text-[12.5px] leading-none font-medium text-white not-italic"
            >
              API
            </i>
            <i
              class="rounded-[10px] bg-white px-2.5 py-[7px] text-[12.5px] leading-none font-medium text-[#0b1233] not-italic"
            >
              Webhooks
            </i>
            <i
              class="rounded-[10px] bg-white px-2.5 py-[7px] text-[12.5px] leading-none font-medium text-[#0b1233] not-italic"
            >
              Zapier
            </i>
          </span>
        </span>
      </article>

      <article
        class="ab-c df-card relative flex min-h-[400px] flex-col overflow-hidden rounded-[var(--radius)] bg-[--panel] p-6 text-[#0b1233] max-sm:min-h-0"
        data-in
        style="--d:.24s"
      >
        <span class="relative z-[2] mb-5 flex items-center justify-between">
          <span
            class="inline-flex h-[26px] items-center rounded-full border border-[--line-2] bg-white px-[11px] text-[12.5px] font-medium text-[--muted]"
          >
            {$t('about_page.diff.d4_pill')}
          </span>
        </span>
        <h3 class="m-0 text-[18px] leading-[1.25] font-medium tracking-[-0.02em]">{$t('about_page.diff.d4_title')}</h3>
        <p class="mt-2.5 mb-6 text-[14.5px] leading-[1.55] text-[--muted]">{$t('about_page.diff.d4_desc')}</p>
        <span class="df-pic tl relative mt-auto h-[140px] overflow-hidden rounded-[var(--radius)]" aria-hidden="true">
          <span class="tl-rail">
            <span class="tl-col">
              <span class="tl-run">
                <span class="tl-tile tl-blue tl-a"
                  ><i></i><i></i><i></i><b>{$t('about_page.diff.tl1')}</b><small>ClassroomHub</small></span
                >
                <span class="tl-tile tl-mint tl-b"
                  ><i></i><i></i><i></i><b>{$t('about_page.diff.tl2')}</b><small>ClassroomHub</small></span
                >
                <span class="tl-tile tl-navy tl-c"
                  ><i></i><i></i><i></i><b>{$t('about_page.diff.tl3')}</b><small>ClassroomHub</small></span
                >
              </span>
            </span>
            <span class="tl-col">
              <span class="tl-run">
                <span class="tl-tile tl-lilac tl-c"
                  ><i></i><i></i><i></i><b>{$t('about_page.diff.tl4')}</b><small>ClassroomHub</small></span
                >
                <span class="tl-tile tl-lime tl-a"
                  ><i></i><i></i><i></i><b>{$t('about_page.diff.tl5')}</b><small>ClassroomHub</small></span
                >
                <span class="tl-tile tl-blue tl-b"
                  ><i></i><i></i><i></i><b>{$t('about_page.diff.tl6')}</b><small>ClassroomHub</small></span
                >
              </span>
            </span>
            <span class="tl-col">
              <span class="tl-run">
                <span class="tl-tile tl-navy tl-b"
                  ><i></i><i></i><i></i><b>{$t('about_page.diff.tl7')}</b><small>ClassroomHub</small></span
                >
                <span class="tl-tile tl-lilac tl-a"
                  ><i></i><i></i><i></i><b>{$t('about_page.diff.tl8')}</b><small>ClassroomHub</small></span
                >
                <span class="tl-tile tl-mint tl-c"
                  ><i></i><i></i><i></i><b>{$t('about_page.diff.tl9')}</b><small>ClassroomHub</small></span
                >
              </span>
            </span>
          </span>
        </span>
      </article>

      <a
        class="relative flex min-h-[400px] flex-col overflow-hidden rounded-[var(--radius)] bg-[#0b1233] p-6 text-white max-sm:min-h-0"
        href={PRODUCT_URLS.help}
        data-in
        style="--d:.32s"
      >
        <span class="relative z-[2] mb-5 flex items-center justify-between">
          <span
            class="inline-flex h-[26px] items-center rounded-full border border-white/[0.22] bg-white/[0.14] px-[11px] text-[12.5px] font-medium text-white"
          >
            {$t('about_page.diff.d5_pill')}
          </span>
          <span class="ab-go grid h-[30px] w-[30px] place-items-center rounded-full bg-white text-[#0b1233]">
            <svg class="h-3.5 w-3.5" viewBox="0 0 16 16" aria-hidden="true">
              <path
                d="M3 8h10M9 4l4 4-4 4"
                fill="none"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
        </span>
        <h3 class="m-0 text-[18px] leading-[1.25] font-medium tracking-[-0.02em] text-white">
          {$t('about_page.diff.d5_title')}
        </h3>
        <p class="mt-2.5 mb-6 text-[14.5px] leading-[1.55] text-white/80">{$t('about_page.diff.d5_desc')}</p>
        <span class="df-pic df-trio relative mt-auto h-[160px] overflow-hidden rounded-[var(--radius)]">
          <img class="absolute inset-0 object-cover object-[50%_58%]" src="/home/images/plugin-publish.jpg" alt="" />
        </span>
      </a>
    </div>
  </section>

  <FaqSection />

  <StoryCarousel />

  <CtaSection />
</main>

<style>
  .ab {
    --spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  .ab .fx {
    border-inline: 0;
  }

  .ab-card:hover .ab-tag {
    transform: translateY(-4px);
  }
  .ab-tag {
    transition: transform 0.5s var(--ease);
  }

  a.ab-c:hover .ab-go {
    transform: rotate(-45deg);
  }
  .ab-go {
    transition: transform 0.4s var(--spring);
  }

  .df-open::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(11, 18, 51, 0.1) 20%, rgba(11, 18, 51, 0.85));
  }

  .df-dev::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    background: linear-gradient(180deg, rgba(11, 18, 51, 0) 50%, rgba(11, 18, 51, 0.6) 100%);
  }

  .ab-c img {
    transition: transform 1.2s var(--ease);
  }
  .ab-c:hover img {
    transform: scale(1.05);
  }
</style>
