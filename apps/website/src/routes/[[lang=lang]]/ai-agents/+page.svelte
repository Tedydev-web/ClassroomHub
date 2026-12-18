<script lang="ts">
  import { onMount } from 'svelte';
  import { PRODUCT_ROOT_DOMAIN } from '@cio/utils/constants';
  import { t } from '$lib/i18n';
  import PrototypeHead from '$lib/components/homepage/prototype-head.svelte';
  import StoryCarousel from '$lib/components/homepage/story-carousel.svelte';
  import CtaSection from '$lib/components/homepage/cta-section.svelte';
  import { avatarDataUri } from '$lib/utils/avatar';
  import { loadPrototypeScripts } from '$lib/utils/load-prototype-scripts';

  const opsHostAvatar = avatarDataUri('MH', '#0542cc');
  const opsAvatars = [
    avatarDataUri('MA', '#0f8a5f'),
    avatarDataUri('TB', '#e0561b'),
    avatarDataUri('KL', '#7c3aed'),
    avatarDataUri('DN', '#0284c7')
  ];

  onMount(() => loadPrototypeScripts(['/home/ai-agents.js', '/home/flow.js', '/home/stories.js']));
</script>

<PrototypeHead />

<main id="top" class="ag">
  <section class="ag-hero" id="hero" aria-labelledby="ag-title">
    <div class="ag-floats" aria-hidden="true">
      <span class="ag-app a1" style="--r:-10deg;--depth:1.3;--d:0s">
        <img src="/home/images/tools/claude-color.svg" alt="" /><em>Claude</em>
      </span>
      <span class="ag-app a2" style="--r:8deg;--depth:1;--d:-2s">
        <img src="/home/images/tools/cursor.svg" alt="" /><em>Cursor</em>
      </span>
      <span class="ag-app a3" style="--r:7deg;--depth:0.8;--d:-4s">
        <img src="/home/images/tools/codex-color.svg" alt="" /><em>Codex</em>
      </span>
      <span class="ag-app a4" style="--r:-6deg;--depth:1.15;--d:-1s">
        <img src="/home/images/tools/mcp.svg" alt="" /><em>{$t('ai_agents_page.hero.any_mcp')}</em>
      </span>
    </div>

    <div class="ag-hero-copy">
      <h1 class="ag-title" id="ag-title" data-words>
        <span class="ag-switch-line">
          {$t('ai_agents_page.hero.switch_prefix')}
          <button
            class="ag-switch"
            type="button"
            role="switch"
            aria-checked="false"
            aria-label={$t('ai_agents_page.hero.switch_aria')}
          >
            <i></i>
          </button>
        </span>
        <span>ClassroomHub</span><br />
        <span class="tone">{$t('ai_agents_page.hero.title_tone')}</span>
      </h1>
      <p class="ag-sub" data-rv>{$t('ai_agents_page.hero.sub')}</p>
      <div class="ag-hero-ctas" data-rv style="--rv:1">
        <a class="btn btn-blue btn-lg" href="#connect">{$t('ai_agents_page.hero.cta')}</a>
      </div>
    </div>

    <div class="ag-rings">
      <i class="ag-ring r1" aria-hidden="true"></i>
      <i class="ag-ring r2" aria-hidden="true"></i>
      <i class="ag-ring r3" aria-hidden="true"></i>
      <span class="ag-ripple" aria-hidden="true"></span>
      <div class="ag-q" aria-live="polite">
        <img src="/home/images/tools/claude-color.svg" alt="" />
        <span class="ag-q-text">{$t('ai_agents_page.hero.ask_placeholder')}</span>
        <i class="ag-q-caret" aria-hidden="true"></i>
        <span class="ag-q-send" aria-hidden="true">
          <svg viewBox="0 0 16 16">
            <path
              d="M8 13V3M3.5 7.5L8 3l4.5 4.5"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </span>
      </div>
      <p class="ag-done" aria-live="polite"><b></b><span></span></p>
    </div>
  </section>

  <section class="ag-ask" id="ask" aria-labelledby="ask-title">
    <div class="ag-hub" data-rv>
      <svg class="hub-lines" viewBox="0 0 1000 1500" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="hubg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#0542cc" stop-opacity=".55" />
            <stop offset="1" stop-color="#8fb0ff" stop-opacity=".25" />
          </linearGradient>
        </defs>
        <path pathLength="1" class="hub-ln" style="--i:0" d="M128 446 C128 606 372 506 398 565" />
        <path pathLength="1" class="hub-ln" style="--i:1" d="M283 360 C283 520 420 420 436 565" />
        <path pathLength="1" class="hub-ln" style="--i:2" d="M445 312 C445 472 470 372 476 565" />
        <path pathLength="1" class="hub-ln" style="--i:3" d="M597 358 C597 518 530 418 524 565" />
        <path pathLength="1" class="hub-ln" style="--i:4" d="M745 412 C745 572 580 472 564 565" />
        <path pathLength="1" class="hub-ln" style="--i:5" d="M894 474 C894 634 628 534 602 565" />
        <path pathLength="1" class="hub-ln b" style="--i:0" d="M398 840 C372 930 500 980 500 1090" />
        <path pathLength="1" class="hub-ln b" style="--i:1" d="M436 840 C420 930 500 980 500 1090" />
        <path pathLength="1" class="hub-ln b" style="--i:2" d="M476 840 C470 930 500 980 500 1090" />
        <path pathLength="1" class="hub-ln b" style="--i:3" d="M524 840 C530 930 500 980 500 1090" />
        <path pathLength="1" class="hub-ln b" style="--i:4" d="M564 840 C580 930 500 980 500 1090" />
        <path pathLength="1" class="hub-ln b" style="--i:5" d="M602 840 C628 930 500 980 500 1090" />
      </svg>
      <div class="hub-tiles" aria-hidden="true">
        <span class="hub-tile" style="--x:12.8%;--y:25.7%;--i:0">
          <img src="/home/images/tools/claude-color.svg" alt="" /><em>Claude</em>
        </span>
        <span class="hub-tile" style="--x:28.3%;--y:20%;--i:1">
          <img src="/home/images/tools/cursor.svg" alt="" /><em>Cursor</em>
        </span>
        <span class="hub-tile" style="--x:44.5%;--y:16.4%;--i:2">
          <img src="/home/images/tools/codex-color.svg" alt="" /><em>Codex</em>
        </span>
        <span class="hub-tile" style="--x:59.7%;--y:19.9%;--i:3">
          <img src="/home/images/tools/vscode.svg" alt="" /><em>VS Code</em>
        </span>
        <span class="hub-tile" style="--x:74.5%;--y:23.5%;--i:4">
          <img src="/home/images/tools/windsurf.svg" alt="" /><em>Windsurf</em>
        </span>
        <span class="hub-tile" style="--x:89.4%;--y:27.4%;--i:5">
          <img src="/home/images/tools/mcp.svg" alt="" /><em>{$t('ai_agents_page.hero.any_mcp')}</em>
        </span>
      </div>
      <div class="hub-copy">
        <h2 class="ag-h2" id="ask-title">
          {$t('ai_agents_page.hub.title_lead')} <span class="tone">{$t('ai_agents_page.hub.title_tone')}</span>
        </h2>
        <p class="ag-sub">{$t('ai_agents_page.hub.sub')}</p>
      </div>
      <div class="hub-core">
        <span class="hub-core-ic"><img src="/logo.svg" alt="" /></span>
        <b>ClassroomHub</b>
        <em>{$t('ai_agents_page.hub.core_sub')}</em>
      </div>
    </div>
  </section>

  <section class="ag-posters" id="can" aria-labelledby="pos-title">
    <div class="ag-head">
      <h2 class="ag-h2" id="pos-title" data-rv>
        {$t('ai_agents_page.posters.heading_lead')}
        <span class="tone">{$t('ai_agents_page.posters.heading_tone')}</span>
      </h2>
      <p class="ag-sub" data-rv style="--rv:1">{$t('ai_agents_page.posters.sub')}</p>
    </div>

    <div class="pos-row">
      <article class="pos pos-a" data-rv style="--rv:0">
        <svg class="pos-art" viewBox="0 0 300 375" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="pos-sky-a" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#0542cc" />
              <stop offset=".6" stop-color="#2a62e6" />
              <stop offset="1" stop-color="#8fb0ff" />
            </linearGradient>
            <linearGradient id="pos-fold-a" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#fff" />
              <stop offset=".55" stop-color="#dce6ff" />
              <stop offset="1" stop-color="#8fb0ff" />
            </linearGradient>
          </defs>
          <rect width="300" height="375" fill="url(#pos-sky-a)" />
          <polygon class="pos-fold" fill="url(#pos-fold-a)" points="0,250 104,176 104,268 300,160 300,375 0,375" />
        </svg>
        <div class="pos-top">
          <h3>{$t('ai_agents_page.posters.p1_text')}</h3>
          <span class="pos-tag">{$t('ai_agents_page.posters.p1_tag')}</span>
        </div>
        <div class="pos-foot"><span>create_course</span><span>{PRODUCT_ROOT_DOMAIN}</span></div>
      </article>

      <article class="pos pos-b" data-rv style="--rv:1">
        <svg class="pos-art" viewBox="0 0 300 375" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="pos-col" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#0542cc" />
              <stop offset="1" stop-color="#6f98f5" />
            </linearGradient>
          </defs>
          <rect width="300" height="375" fill="#f1f5ff" />
          <g class="pos-cols">
            <rect x="0" y="0" width="100" height="215" fill="url(#pos-col)" />
            <rect x="100" y="0" width="100" height="215" fill="url(#pos-col)" opacity=".86" />
            <rect x="200" y="0" width="100" height="215" fill="url(#pos-col)" opacity=".72" />
          </g>
          <polygon
            class="pos-fold"
            fill="#f1f5ff"
            points="0,195 100,135 100,190 200,130 200,185 300,125 300,375 0,375"
          />
        </svg>
        <div class="pos-bottom">
          <h3>{$t('ai_agents_page.posters.p2_text')}</h3>
          <span class="pos-tag solid">{$t('ai_agents_page.posters.p2_tag')}</span>
        </div>
        <div class="pos-foot dark"><span>add_course_member</span><span>{PRODUCT_ROOT_DOMAIN}</span></div>
      </article>

      <article class="pos pos-c" data-rv style="--rv:2">
        <svg class="pos-art" viewBox="0 0 300 375" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="pos-sky-c" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#0542cc" />
              <stop offset=".65" stop-color="#1c4fd6" />
              <stop offset="1" stop-color="#8fb0ff" />
            </linearGradient>
            <linearGradient id="pos-fold-c" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#fff" />
              <stop offset=".6" stop-color="#e3ebff" />
              <stop offset="1" stop-color="#8fb0ff" />
            </linearGradient>
          </defs>
          <rect width="300" height="375" fill="url(#pos-sky-c)" />
          <polygon class="pos-fold" fill="url(#pos-fold-c)" points="0,330 122,222 122,300 300,196 300,375 0,375" />
        </svg>
        <div class="pos-top">
          <h3>{$t('ai_agents_page.posters.p3_text')}</h3>
          <span class="pos-tag">{$t('ai_agents_page.posters.p3_tag')}</span>
        </div>
        <div class="pos-foot"><span>get_student_analytics</span><span>{PRODUCT_ROOT_DOMAIN}</span></div>
      </article>
    </div>

    <div class="pos-cta" data-rv style="--rv:3">
      <a class="btn btn-blue btn-lg" href="#connect">{$t('ai_agents_page.hero.cta')}</a>
    </div>
  </section>

  <section class="ag-ops" id="ops" aria-labelledby="ops-title">
    <div class="ag-head">
      <h2 class="ag-h2" id="ops-title" data-rv>
        {$t('ai_agents_page.ops.heading_lead')} <span class="tone">{$t('ai_agents_page.ops.heading_tone')}</span>
      </h2>
      <p class="ag-sub" data-rv style="--rv:1">{$t('ai_agents_page.ops.sub')}</p>
    </div>

    <div class="ops-board" id="ops-board">
      <div class="ops-col">
        <div class="ops-w ops-hi" style="--i:0;--fx:-60px;--fy:-40px;--fr:-6deg;--depth:-26">
          <img src={opsHostAvatar} alt="" />
          <div class="ops-hi-pill">
            <b>{$t('ai_agents_page.ops.hi_title')}</b>
            <span><em id="ops-done">0</em> {$t('ai_agents_page.ops.hi_sub')}</span>
            <i class="ops-kebab" aria-hidden="true"><i></i><i></i><i></i></i>
          </div>
        </div>

        <div class="ops-w ops-list" style="--i:1;--fx:-80px;--fy:60px;--fr:4deg;--depth:14">
          <div class="ops-w-head">
            <span class="ops-ic" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>
            </span>
            <div>
              <b>{$t('ai_agents_page.ops.list_title')}</b>
              <span class="ops-mono">list_course_analytics_students</span>
            </div>
            <button class="ops-go" type="button" id="ops-refresh" aria-label={$t('ai_agents_page.ops.refresh_aria')}>
              <svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8" /></svg>
            </button>
          </div>
          <ul class="ops-rows" id="ops-rows">
            <li style="--r:0">
              <button type="button" aria-pressed="false">
                <img src={opsAvatars[0]} alt="" />
                <span class="ops-who">
                  <b>{$t('ai_agents_page.ops.r1_name')}</b>
                  <span class="ops-prog"><i style="--p:60%"></i><em>60%</em></span>
                </span>
                <span class="ops-pill ok">{$t('ai_agents_page.ops.status_ok')}</span>
              </button>
            </li>
            <li class="late" style="--r:1">
              <button type="button" aria-pressed="false">
                <img src={opsAvatars[1]} alt="" />
                <span class="ops-who">
                  <b>{$t('ai_agents_page.ops.r2_name')}</b>
                  <span class="ops-prog"><i style="--p:45%"></i><em>45%</em></span>
                </span>
                <span class="ops-pill risk">{$t('ai_agents_page.ops.status_risk')}</span>
                <span class="ops-act">{$t('ai_agents_page.ops.remind')}</span>
              </button>
            </li>
            <li style="--r:2">
              <button type="button" aria-pressed="false">
                <img src={opsAvatars[2]} alt="" />
                <span class="ops-who">
                  <b>{$t('ai_agents_page.ops.r3_name')}</b>
                  <span class="ops-prog"><i style="--p:0%"></i><em>0%</em></span>
                </span>
                <span class="ops-pill idle">{$t('ai_agents_page.ops.status_idle')}</span>
                <span class="ops-act">{$t('ai_agents_page.ops.remind')}</span>
              </button>
            </li>
            <li style="--r:3">
              <button type="button" aria-pressed="false">
                <img src={opsAvatars[3]} alt="" />
                <span class="ops-who">
                  <b>{$t('ai_agents_page.ops.r4_name')}</b>
                  <span class="ops-prog"><i style="--p:20%"></i><em>20%</em></span>
                </span>
                <span class="ops-pill ok">{$t('ai_agents_page.ops.status_ok')}</span>
              </button>
            </li>
          </ul>
          <p class="ops-foot">
            <span class="ops-lbl">{$t('ai_agents_page.ops.foot1_label')}</span>
            {$t('ai_agents_page.ops.foot1_text')}
          </p>
        </div>
      </div>

      <div class="ops-col">
        <div class="ops-w ops-gauge" style="--i:2;--fx:70px;--fy:-50px;--fr:5deg;--depth:-14">
          <div class="ops-w-head">
            <span class="ops-ic" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="12" cy="12" r="1.2" />
              </svg>
            </span>
            <div><b id="ops-g-name">{$t('ai_agents_page.ops.gauge_name')}</b></div>
            <button class="ops-toggle" type="button" id="ops-auto" role="switch" aria-checked="true">
              <span>{$t('ai_agents_page.ops.auto_remind')}</span>
              <i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3v8M6.4 6.6a8 8 0 1 0 11.2 0" /></svg></i>
            </button>
          </div>
          <span class="ops-due">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="13" r="8" />
              <path d="M12 9v4l2.5 2M9 2h6" />
            </svg>
            <b id="ops-g-due">{$t('ai_agents_page.ops.due')}</b>
          </span>
          <div class="ops-dial">
            <svg class="ops-ticks" id="ops-ticks" viewBox="0 0 320 180" aria-hidden="true"></svg>
            <div class="ops-read">
              <b id="ops-g-pct">0%</b><span id="ops-g-sub">{$t('ai_agents_page.ops.gauge_sub')}</span>
            </div>
            <span class="ops-min" aria-hidden="true">0%</span><span class="ops-max" aria-hidden="true">100%</span>
            <p class="ops-toast" id="ops-toast" role="status"></p>
          </div>
          <div class="ops-tabs" role="tablist" aria-label={$t('ai_agents_page.ops.tabs_aria')}>
            <button type="button" role="tab" aria-selected="true" data-g="0">{$t('ai_agents_page.ops.tab1')}</button>
            <button type="button" role="tab" aria-selected="false" data-g="1">{$t('ai_agents_page.ops.tab2')}</button>
            <button type="button" role="tab" aria-selected="false" data-g="2">{$t('ai_agents_page.ops.tab3')}</button>
          </div>
          <p class="ops-foot">
            <span class="ops-lbl">{$t('ai_agents_page.ops.foot2_label')}</span>
            {$t('ai_agents_page.ops.foot2_text')}
          </p>
        </div>

        <div class="ops-w ops-scenes" style="--i:3;--fx:80px;--fy:70px;--fr:-4deg;--depth:24">
          <div class="ops-tiles">
            <button class="ops-tile on" type="button" aria-pressed="true" data-t="0">
              <span class="ops-tile-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8M15 7h6v6" /></svg>
              </span>
              <i class="ops-dots2" aria-hidden="true"><i></i><i></i></i>
              <b>{$t('ai_agents_page.ops.tile1_title')}</b>
              <span class="ops-type" data-text={$t('ai_agents_page.ops.tile1_stat')}>
                {$t('ai_agents_page.ops.tile1_stat')}
              </span>
              <em class="ops-mono">get_course_analytics</em>
            </button>
            <button class="ops-tile" type="button" aria-pressed="false" data-t="1">
              <span class="ops-tile-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <circle cx="9" cy="8" r="3.5" />
                  <path
                    d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 5.2a3.3 3.3 0 0 1 0 6M18 14.4c2 .8 3.5 2.6 3.5 5.6"
                  />
                </svg>
              </span>
              <i class="ops-dots2" aria-hidden="true"><i></i><i></i></i>
              <b>{$t('ai_agents_page.ops.tile2_title')}</b>
              <span class="ops-swatch"><i></i>{$t('ai_agents_page.ops.tile2_stat')}</span>
              <em class="ops-mono">get_student_analytics</em>
            </button>
          </div>
          <div class="ops-more">
            <span class="ops-plus" aria-hidden="true">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" /></svg>
            </span>
            <span class="ops-more-txt">
              <b>{$t('ai_agents_page.ops.ask_title')}</b><em>{$t('ai_agents_page.ops.ask_sub')}</em>
            </span>
            <button class="ops-see" type="button" id="ops-see" aria-expanded="false" aria-controls="ops-extra">
              {$t('ai_agents_page.ops.see_all')}
            </button>
          </div>
          <ul class="ops-extra" id="ops-extra" hidden>
            <li style="--c:0">{$t('ai_agents_page.ops.e1')}</li>
            <li style="--c:1">{$t('ai_agents_page.ops.e2')}</li>
            <li style="--c:2">{$t('ai_agents_page.ops.e3')}</li>
            <li style="--c:3">{$t('ai_agents_page.ops.e4')}</li>
            <li style="--c:4">{$t('ai_agents_page.ops.e5')}</li>
            <li style="--c:5">{$t('ai_agents_page.ops.e6')}</li>
            <li style="--c:6">{$t('ai_agents_page.ops.e7')}</li>
            <li style="--c:7">{$t('ai_agents_page.ops.e8')}</li>
            <li style="--c:8">{$t('ai_agents_page.ops.e9')}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="hw" id="connect" aria-labelledby="steps-title">
    <div class="hw-card">
      <div class="hw-head">
        <span class="hw-eyebrow" data-rv>{$t('ai_agents_page.how.eyebrow')}</span>
        <h2 class="hw-h2" id="steps-title" data-rv style="--rv:1">{$t('ai_agents_page.how.title')}</h2>
        <p class="hw-sub" data-rv style="--rv:2">{$t('ai_agents_page.how.sub')}</p>
      </div>

      <div class="hw-grid" id="hw">
        <div class="hw-visual" data-rv style="--rv:1">
          <div class="hw-photo"><img src="/home/images/hero-boardroom.jpg" alt="" /></div>
          <span class="hw-pill" id="hw-pill">{$t('ai_agents_page.how.step1_title')}</span>
          <div class="hw-float">
            <div class="hw-panel on" data-p="0">
              <b class="hw-pt">{$t('ai_agents_page.how.step1_title')}</b>
              <div class="ag-code">
                <div class="ag-code-tabs" role="tablist" aria-label="Client">
                  <button type="button" role="tab" aria-selected="true" data-k="claude">Claude Code</button>
                  <button type="button" role="tab" aria-selected="false" data-k="codex">Codex</button>
                  <button type="button" role="tab" aria-selected="false" data-k="cursor">Cursor</button>
                </div>
                <pre id="ag-code-pre"></pre>
                <button class="ag-copy" type="button" id="ag-copy">{$t('ai_agents_page.how.copy')}</button>
              </div>
            </div>
            <div class="hw-panel" data-p="1">
              <img class="hw-logo" src="/logo.svg" alt="" />
              <b class="hw-pt">{$t('ai_agents_page.how.auth_title')}</b>
              <span class="hw-ps">{$t('ai_agents_page.how.auth_sub')}</span>
              <div class="hw-btns">
                <em>{$t('ai_agents_page.how.cancel')}</em><em class="ok">{$t('ai_agents_page.how.approve')}</em>
              </div>
            </div>
            <div class="hw-panel" data-p="2">
              <b class="hw-pt">{$t('ai_agents_page.how.step3_title')}</b>
              <div class="hw-ask">
                <span>{$t('ai_agents_page.how.sample_ask')}</span>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path
                    d="M2 8l12-5-5 12-2-5z"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.3"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
              <span class="hw-ps">{$t('ai_agents_page.how.panel3_sub')}</span>
            </div>
          </div>
        </div>

        <ol class="hw-steps" data-rv style="--rv:2">
          <li class="on" tabindex="0" data-s="0">
            <span class="hw-ic">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M4 7h16M4 12h16M4 17h10"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                />
              </svg>
            </span>
            <div>
              <h3><span class="hw-num">01.</span> {$t('ai_agents_page.how.step1_title')}</h3>
              <p>{$t('ai_agents_page.how.step1_desc')}</p>
            </div>
          </li>
          <li tabindex="0" data-s="1">
            <span class="hw-ic">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z M9 12l2.2 2.2L15.5 10"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </span>
            <div>
              <h3><span class="hw-num">02.</span> {$t('ai_agents_page.how.step2_title')}</h3>
              <p>{$t('ai_agents_page.how.step2_desc')}</p>
            </div>
          </li>
          <li tabindex="0" data-s="2">
            <span class="hw-ic">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M5 6h14v10H9l-4 3z"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linejoin="round"
                />
              </svg>
            </span>
            <div>
              <h3><span class="hw-num">03.</span> {$t('ai_agents_page.how.step3_title')}</h3>
              <p>{$t('ai_agents_page.how.step3_desc')}</p>
            </div>
          </li>
        </ol>
      </div>

      <div class="ag-ctas center" data-rv>
        <a class="btn btn-blue btn-lg" href="/signup">{$t('ai_agents_page.how.cta')}</a>
      </div>
    </div>
  </section>

  <CtaSection />

  <StoryCarousel sectionClass="rails block" />
</main>
