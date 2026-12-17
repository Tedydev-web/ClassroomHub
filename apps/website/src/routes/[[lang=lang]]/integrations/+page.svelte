<script lang="ts">
  import { onMount } from 'svelte';
  import { ZAPIER_LISTING_URL } from '@cio/utils/constants/zapier';
  import { t } from '$lib/i18n';
  import PrototypeHead from '$lib/components/homepage/prototype-head.svelte';
  import StoryCarousel from '$lib/components/homepage/story-carousel.svelte';
  import CtaSection from '$lib/components/homepage/cta-section.svelte';
  import CompaniesStrip from '$lib/components/homepage/companies-strip.svelte';
  import { loadPrototypeScripts } from '$lib/utils/load-prototype-scripts';

  onMount(() => loadPrototypeScripts(['/home/kit.js', '/home/stories.js', '/home/flow.js']));
</script>

<PrototypeHead />

<main id="top" class="kit">
  <section class="hx-orbit" data-hero aria-labelledby="hero-title">
    <div class="korbit" data-orbit>
      <svg class="orbit-paths" aria-hidden="true"></svg>
      <button type="button" class="orbit-ic" data-ring="0" data-phase="0.02" data-name="Claude" style="--i:0">
        <img src="/home/images/tools/claude-color.svg" alt="Claude" />
      </button>
      <button type="button" class="orbit-ic" data-ring="0" data-phase="0.19" data-name="Zoom" style="--i:1">
        <img src="/home/images/tools/zoom.svg" alt="Zoom" />
      </button>
      <button type="button" class="orbit-ic" data-ring="0" data-phase="0.36" data-name="Okta" style="--i:2">
        <img src="/home/images/tools/okta.svg" alt="Okta" />
      </button>
      <button type="button" class="orbit-ic" data-ring="0" data-phase="0.52" data-name="YouTube" style="--i:3">
        <img src="/home/images/tools/youtube.svg" alt="YouTube" />
      </button>
      <button type="button" class="orbit-ic" data-ring="0" data-phase="0.69" data-name="Notion" style="--i:4">
        <img src="/home/images/tools/notion.svg" alt="Notion" />
      </button>
      <button type="button" class="orbit-ic" data-ring="0" data-phase="0.86" data-name="Zapier" style="--i:12">
        <img src="/home/images/tools/zapier.svg" alt="Zapier" />
      </button>
      <button type="button" class="orbit-ic" data-ring="1" data-phase="0.08" data-name="Cursor" style="--i:5">
        <img src="/home/images/tools/cursor.svg" alt="Cursor" />
      </button>
      <button type="button" class="orbit-ic" data-ring="1" data-phase="0.22" data-name="Google Drive" style="--i:6">
        <img src="/home/images/tools/googledrive.svg" alt="Google Drive" />
      </button>
      <button type="button" class="orbit-ic" data-ring="1" data-phase="0.36" data-name="Codex" style="--i:7">
        <img src="/home/images/tools/codex-color.svg" alt="Codex" />
      </button>
      <button type="button" class="orbit-ic" data-ring="1" data-phase="0.5" data-name="Google Meet" style="--i:8">
        <img src="/home/images/tools/googlemeet.svg" alt="Google Meet" />
      </button>
      <button type="button" class="orbit-ic" data-ring="1" data-phase="0.64" data-name="Auth0" style="--i:9">
        <img src="/home/images/tools/auth0.svg" alt="Auth0" />
      </button>
      <button type="button" class="orbit-ic" data-ring="1" data-phase="0.78" data-name="Vimeo" style="--i:10">
        <img src="/home/images/tools/vimeo.svg" alt="Vimeo" />
      </button>
      <button type="button" class="orbit-ic" data-ring="1" data-phase="0.92" data-name="Telegram" style="--i:11">
        <img src="/home/images/tools/telegram.svg" alt="Telegram" />
      </button>

      <div class="orbit-copy">
        <span class="k-pill plain k-fade" style="--d:0">{$t('integrations_page.hero.pill')}</span>
        <h1 class="k-title" id="hero-title">
          <span class="ln"><span>{$t('integrations_page.hero.title_line1')}</span></span>
          <span class="ln"><span><span class="tone">{$t('integrations_page.hero.title_line2')}</span></span></span>
        </h1>
        <p class="k-sub k-fade" style="--d:1">{$t('integrations_page.hero.sub')}</p>
        <div class="k-ctas k-fade" style="--d:2">
          <a class="btn btn-blue btn-lg" href="/signup">{$t('nav.start_free')}</a>
          <a class="btn btn-line btn-lg" href="#connect">{$t('integrations_page.hero.cta_secondary')}</a>
        </div>
      </div>

      <div class="stack k-fade" style="--d:3" aria-hidden="true">
        <div class="stack-n">
          <span class="ic"><img src="/logo.svg" alt="" /></span>
          <p><b>{$t('integrations_page.stack.n1_title')}</b><span>{$t('integrations_page.stack.n1_sub')}</span></p>
          <em>200 OK</em>
        </div>
        <div class="stack-n">
          <span class="ic"><img src="/home/images/tools/claude-color.svg" alt="" /></span>
          <p><b>{$t('integrations_page.stack.n2_title')}</b><span>{$t('integrations_page.stack.n2_sub')}</span></p>
          <em>{$t('integrations_page.stack.n2_badge')}</em>
        </div>
        <div class="stack-n">
          <span class="ic"><img src="/home/images/tools/okta.svg" alt="" /></span>
          <p><b>{$t('integrations_page.stack.n3_title')}</b><span>{$t('integrations_page.stack.n3_sub')}</span></p>
          <em>{$t('integrations_page.stack.n3_badge')}</em>
        </div>
        <div class="stack-n">
          <span class="ic"><img src="/home/images/tools/youtube.svg" alt="" /></span>
          <p><b>{$t('integrations_page.stack.n4_title')}</b><span>{$t('integrations_page.stack.n4_sub')}</span></p>
          <em>{$t('integrations_page.stack.n4_badge')}</em>
        </div>
      </div>
    </div>
  </section>

  <CompaniesStrip />

  <section class="fc-sec" id="connect" aria-label={$t('integrations_page.section_aria')}>
    <article class="fc" data-rv>
      <div class="fc-media" style="--op:50% 30%">
        <img class="fc-bg" src="/home/images/workshop.jpg" alt="" />
        <div class="g g-bot g-solid">
          <div class="g-head"><b>Claude</b><span>{$t('integrations_page.mcp_card.mock_status')}</span></div>
          <div class="g-list" data-tick>
            <div class="g-li done"><i class="tick"></i><span>{$t('integrations_page.mcp_card.step1')}</span></div>
            <div class="g-li"><i class="tick"></i><span>{$t('integrations_page.mcp_card.step2')}</span></div>
            <div class="g-li"><i class="tick"></i><span>{$t('integrations_page.mcp_card.step3')}</span></div>
            <div class="g-li"><i class="tick"></i><span>{$t('integrations_page.mcp_card.step4')}</span></div>
          </div>
        </div>
      </div>
      <div class="fc-body">
        <span class="fc-pill violet">{$t('integrations_page.mcp_card.pill')}</span>
        <h3 class="fc-h">{$t('integrations_page.mcp_card.title')}</h3>
        <p class="fc-p">{$t('integrations_page.mcp_card.desc')}</p>
        <div class="fc-feat">
          <span class="fc-feat-l">{$t('use_cases.features_label')}</span>
          <ul>
            <li>Claude</li>
            <li>ChatGPT</li>
            <li>Cursor</li>
            <li>Codex</li>
            <li>MCP Clients</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="fc fc-rev" data-rv>
      <div class="fc-media" style="--op:50% 45%">
        <img class="fc-bg" src="/home/images/analytics.jpg" alt="" />
        <div class="g g-bot g-solid">
          <div class="g-head"><b>{$t('integrations_page.webhook_card.mock_head')}</b><span>200 OK · 84 ms</span></div>
          <div class="g-code">
            <pre><u>POST</u> https://crm.brand.vn/hooks
&#123;
  "event": <em>"course.completed"</em>,
  "student": <em>"linh@acme.vn"</em>,
  "course": <em>"Onboarding 101"</em>,
  "score": 92
&#125;</pre>
          </div>
        </div>
      </div>
      <div class="fc-body">
        <span class="fc-pill">{$t('integrations_page.webhook_card.pill')}</span>
        <h3 class="fc-h">{$t('integrations_page.webhook_card.title')}</h3>
        <p class="fc-p">{$t('integrations_page.webhook_card.desc')}</p>
        <div class="fc-feat">
          <span class="fc-feat-l">{$t('use_cases.features_label')}</span>
          <ul>
            <li>{$t('integrations_page.webhook_card.f1')}</li>
            <li>{$t('integrations_page.webhook_card.f2')}</li>
            <li>{$t('integrations_page.webhook_card.f3')}</li>
            <li>Zapier</li>
            <li>REST API</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="fc" data-rv>
      <div class="fc-media" style="--op:50% 40%">
        <img
          class="fc-bg"
          src="https://images.unsplash.com/photo-1758518730037-a16581a040e8?auto=format&fit=crop&w=1400&q=72"
          alt=""
        />
        <div class="g g-bot g-solid">
          <div class="g-head"><b>{$t('integrations_page.zapier_card.mock_head')}</b><span>On</span></div>
          <div class="g-list" data-tick>
            <div class="g-li done">
              <i class="tick"></i><span>{$t('integrations_page.zapier_card.step1')}</span><em class="blue">Trigger</em>
            </div>
            <div class="g-li">
              <i class="tick"></i><span>{$t('integrations_page.zapier_card.step2')}</span><em class="blue">Action</em>
            </div>
            <div class="g-li">
              <i class="tick"></i><span>{$t('integrations_page.zapier_card.step3')}</span><em class="blue">Action</em>
            </div>
          </div>
        </div>
      </div>
      <div class="fc-body">
        <span class="fc-pill">Zapier</span>
        <h3 class="fc-h">{$t('integrations_page.zapier_card.title')}</h3>
        <p class="fc-p">{$t('integrations_page.zapier_card.desc')}</p>
        <div class="fc-feat">
          <span class="fc-feat-l">{$t('use_cases.features_label')}</span>
          <ul>
            <li>{$t('integrations_page.zapier_card.f1')}</li>
            <li>{$t('integrations_page.zapier_card.f2')}</li>
            <li>{$t('integrations_page.zapier_card.f3')}</li>
            <li>{$t('integrations_page.zapier_card.f4')}</li>
            <li>{$t('integrations_page.zapier_card.f5')}</li>
            <li>{$t('integrations_page.zapier_card.f6')}</li>
          </ul>
        </div>
        <a class="fc-btn" href={ZAPIER_LISTING_URL} target="_blank" rel="noopener noreferrer">
          <span>{$t('integrations_page.zapier_card.cta')}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
      </div>
    </article>

    <article class="fc fc-rev" data-rv>
      <div class="fc-media" style="--op:50% 25%">
        <img class="fc-bg" src="/home/images/hero-boardroom.jpg" alt="" />
        <div class="g g-bot g-solid">
          <div class="g-head"><b>{$t('integrations_page.sso_card.mock_head')}</b><span>learn.brand.vn</span></div>
          <div class="g-btns" data-cycle="1600">
            <span class="on"
              ><img src="/home/images/tools/okta.svg" alt="" />{$t('integrations_page.sso_card.btn1')}</span
            >
            <span><img src="/home/images/tools/google.svg" alt="" />{$t('integrations_page.sso_card.btn2')}</span>
            <span><img src="/home/images/tools/auth0.svg" alt="" />{$t('integrations_page.sso_card.btn3')}</span>
            <span><img src="/logo.svg" alt="" />{$t('integrations_page.sso_card.btn4')}</span>
          </div>
        </div>
      </div>
      <div class="fc-body">
        <span class="fc-pill green">{$t('integrations_page.sso_card.pill')}</span>
        <h3 class="fc-h">{$t('integrations_page.sso_card.title')}</h3>
        <p class="fc-p">{$t('integrations_page.sso_card.desc')}</p>
        <div class="fc-feat">
          <span class="fc-feat-l">{$t('use_cases.features_label')}</span>
          <ul>
            <li>Okta</li>
            <li>Google Workspace</li>
            <li>Auth0</li>
            <li>{$t('integrations_page.sso_card.f4')}</li>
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
