<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/state';
  import { DEFAULT_LOCALE, t, type Locale } from '$lib/i18n';
  import PrototypeHead from '$lib/components/homepage/prototype-head.svelte';
  import StoryCarousel from '$lib/components/homepage/story-carousel.svelte';
  import CtaSection from '$lib/components/homepage/cta-section.svelte';
  import CompaniesStrip from '$lib/components/homepage/companies-strip.svelte';
  import { loadPrototypeScripts } from '$lib/utils/load-prototype-scripts';

  let locale = $derived((page.data.locale ?? DEFAULT_LOCALE) as Locale);

  const BARS_MARKETING = [28, 34, 30, 44, 40, 52, 48, 78, 58, 62, 54, 66];
  const GHOST_MARKETING = [46, 52, 50, 64, 58, 70, 66, 92, 76, 80, 72, 84];
  const MARKETING_VALS = ['182', '221', '196', '286', '260', '338', '312', '512', '377', '402', '351', '428'];
  const MARKETING_METRICS = [
    ['80', '22', '8'],
    ['97', '27', '10'],
    ['86', '24', '9'],
    ['126', '34', '13'],
    ['114', '31', '12'],
    ['149', '41', '15'],
    ['137', '37', '14'],
    ['225', '61', '23'],
    ['166', '45', '17'],
    ['177', '48', '18'],
    ['154', '42', '16'],
    ['188', '51', '19']
  ];
  const BARS_COHORT = [52, 60, 48, 70, 84, 62, 58, 74, 66, 80, 72, 64];
  const GHOST_FULL = [100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100];
  const COHORT_VALS = ['25', '29', '23', '34', '41', '30', '28', '36', '32', '38', '35', '31'];
  const BARS_COURSE = [100, 96, 93, 90, 88, 86, 68, 66, 65, 64, 64, 64];
  const COURSE_VALS = ['100%', '96%', '93%', '90%', '88%', '86%', '68%', '66%', '65%', '64%', '64%', '64%'];

  function buildChartData(lang: Locale) {
    const isEn = lang === 'en';
    const xWeeks = isEn
      ? ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12']
      : ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'];
    const xDays = ['2', '5', '7', '10', '12', '15', '17', '20', '22', '25', '27', '30'];
    const xLessons = isEn
      ? ['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9', 'L10', 'L11', 'L12']
      : ['B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B9', 'B10', 'B11', 'B12'];

    return [
      {
        total: '4,812',
        label: isEn ? 'Landing views in the last 90 days' : 'Lượt xem trang giới thiệu trong 90 ngày qua',
        period: isEn ? '90 days' : '90 ngày',
        x: xWeeks,
        tipLabel: isEn ? 'Landing views' : 'Lượt xem trang',
        focus: 7,
        bars: BARS_MARKETING,
        ghost: GHOST_MARKETING,
        points: MARKETING_VALS.map((value, idx) => ({
          value,
          rows: [
            [MARKETING_METRICS[idx][0], isEn ? 'Course page views' : 'Xem trang khóa học'],
            [MARKETING_METRICS[idx][1], isEn ? 'Enrollments' : 'Lượt ghi danh'],
            [MARKETING_METRICS[idx][2], isEn ? 'Completions' : 'Lượt hoàn thành']
          ]
        }))
      },
      {
        total: '78%',
        label: isEn ? 'Average progress, Onboarding cohort' : 'Tiến độ trung bình lớp Hội nhập',
        period: isEn ? '30 days' : '30 ngày',
        x: xDays,
        tipLabel: isEn ? 'Logged in' : 'Đăng nhập học',
        focus: 4,
        bars: BARS_COHORT,
        ghost: GHOST_FULL,
        points: COHORT_VALS.map((value) => ({
          value: isEn ? `${value} of 48` : `${value} / 48 học viên`,
          rows: [
            ['3', isEn ? 'Overdue on a goal' : 'Quá hạn mục tiêu'],
            ['5', isEn ? 'At risk' : 'Cần hỗ trợ'],
            ['12', isEn ? 'Completed' : 'Đã hoàn thành']
          ]
        }))
      },
      {
        total: '64%',
        label: isEn ? 'Completion rate, Product basics' : 'Tỷ lệ hoàn thành, Kiến thức sản phẩm',
        period: isEn ? 'All time' : 'Toàn thời gian',
        x: xLessons,
        tipLabel: isEn ? 'Finished this lesson' : 'Hoàn thành bài học',
        focus: 6,
        bars: BARS_COURSE,
        ghost: GHOST_FULL,
        points: COURSE_VALS.map((value, idx) => ({
          value,
          rows: [
            [
              isEn ? `Lesson ${idx + 1}` : `Bài ${idx + 1}`,
              idx === 6
                ? isEn
                  ? 'Biggest drop: 18 points'
                  : 'Giảm mạnh nhất: 18 điểm'
                : isEn
                  ? 'Lesson completion'
                  : 'Hoàn thành bài'
            ],
            ['71%', isEn ? 'Average grade' : 'Điểm trung bình'],
            [isEn ? '5.5 days' : '5,5 ngày', isEn ? 'Median time to finish' : 'Thời gian học trung vị']
          ]
        }))
      }
    ];
  }

  let chartScriptTag = $derived(
    `<script type="application/json" id="chart-data">${JSON.stringify(buildChartData(locale))}</` + 'script>'
  );

  onMount(() => loadPrototypeScripts(['/home/kit.js', '/home/stories.js', '/home/flow.js']));
</script>

<PrototypeHead />

<main id="top" class="kit">
  <section class="hx-split" data-hero aria-labelledby="hero-title">
    <div class="hx-split-in">
      <div class="hx-split-copy">
        <span class="k-pill k-fade" style="--d:0">
          <b>{$t('analytics_page.hero.pill_label')}</b>{$t('analytics_page.hero.pill_text')}
        </span>
        <h1 class="k-title" id="hero-title">
          <span class="ln"><span>{$t('analytics_page.hero.title_line1')}</span></span>
          <span class="ln">
            <span>
              <span class="k-dots" aria-hidden="true">
                <i><svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8" /></svg></i>
                <i><svg viewBox="0 0 24 24"><path d="M17 7L7 17M15 17H7V9" /></svg></i>
              </span>
              {$t('analytics_page.hero.title_line2')}
            </span>
          </span>
        </h1>
        <p class="k-sub k-fade" style="--d:1">{$t('analytics_page.hero.sub')}</p>
        <div class="k-ctas k-fade" style="--d:2">
          <a class="btn btn-blue btn-lg" href="/signup">{$t('nav.start_free')}</a>
          <a class="btn btn-line btn-lg" href="#views">{$t('analytics_page.hero.cta_secondary')}</a>
        </div>
      </div>

      <div class="kchart" id="chart" data-hero>
        <div class="chart-top">
          <div>
            <p class="chart-num">4,812</p>
            <p class="chart-lab">{$t('analytics_page.chart.default_label')}</p>
          </div>
          <button class="chart-period" type="button">
            {$t('analytics_page.chart.period_prefix')} <b>{$t('analytics_page.chart.default_period')}</b>
            <span aria-hidden="true">⌄</span>
          </button>
        </div>
        <div class="chart-chips" role="tablist" aria-label={$t('analytics_page.chart.tabs_aria')}>
          <button type="button" class="on">{$t('analytics_page.chart.tab_marketing')}</button>
          <button type="button">{$t('analytics_page.chart.tab_cohort')}</button>
          <button type="button">{$t('analytics_page.chart.tab_course')}</button>
        </div>
        <div class="chart-plot">
          <div class="chart-bars">
            {#each Array.from({ length: 12 }) as _, idx (idx)}
              <i class="chart-bar" style="--i:{idx}"></i>
            {/each}
          </div>
          <div class="chart-x">
            {#each Array.from({ length: 12 }) as _, idx (idx)}
              <span></span>
            {/each}
          </div>
          <div class="chart-tip" aria-live="polite">
            <small></small><strong></strong>
            <ul></ul>
          </div>
        </div>
      </div>
    </div>
    {@html chartScriptTag}
  </section>

  <CompaniesStrip />

  <section class="fc-sec" id="views" aria-label={$t('analytics_page.section_aria')}>
    <article class="fc" data-rv>
      <div class="fc-media" style="--op:50% 35%">
        <img class="fc-bg" src="/home/images/analytics.jpg" alt="" />
        <div class="g g-top">
          <div class="g-kpis">
            <div><b data-count="4812" data-suffix="">0</b><span>{$t('analytics_page.marketing.kpi1')}</span></div>
            <div><b data-count="3140" data-suffix="">0</b><span>{$t('analytics_page.marketing.kpi2')}</span></div>
            <div><b data-count="286" data-suffix="">0</b><span>{$t('analytics_page.marketing.kpi3')}</span></div>
          </div>
        </div>
        <div class="g g-bot g-solid">
          <div class="g-head">
            <b>{$t('analytics_page.marketing.funnel_title')}</b>
            <span>{$t('analytics_page.marketing.funnel_period')}</span>
          </div>
          <div class="g-funnel">
            <div><span>{$t('analytics_page.marketing.kpi1')}</span><i style="--w:100;--i:0"></i><em>4,812</em></div>
            <div><span>{$t('analytics_page.marketing.f_row2')}</span><i style="--w:44;--i:1"></i><em>2,117</em></div>
            <div><span>{$t('analytics_page.marketing.kpi3')}</span><i style="--w:13;--i:2"></i><em>286</em></div>
            <div><span>{$t('analytics_page.marketing.f_row4')}</span><i style="--w:5;--i:3"></i><em>112</em></div>
          </div>
        </div>
      </div>
      <div class="fc-body">
        <span class="fc-pill">{$t('analytics_page.marketing.pill')}</span>
        <h3 class="fc-h">{$t('analytics_page.marketing.title')}</h3>
        <p class="fc-p">{$t('analytics_page.marketing.desc')}</p>
        <div class="fc-feat">
          <span class="fc-feat-l">{$t('use_cases.features_label')}</span>
          <ul>
            <li>{$t('analytics_page.marketing.f1')}</li>
            <li>{$t('analytics_page.marketing.f2')}</li>
            <li>{$t('analytics_page.marketing.f3')}</li>
            <li>{$t('analytics_page.marketing.f4')}</li>
            <li>{$t('analytics_page.marketing.f5')}</li>
            <li>{$t('analytics_page.marketing.f6')}</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="fc fc-rev" data-rv>
      <div class="fc-media" style="--op:50% 40%">
        <img class="fc-bg" src="/home/images/workshop.jpg" alt="" />
        <div class="g g-top">
          <div class="g-kpis">
            <div><b data-count="31" data-suffix="">0</b><span>{$t('analytics_page.cohort.kpi1')}</span></div>
            <div><b data-count="78" data-suffix="%">0%</b><span>{$t('analytics_page.cohort.kpi2')}</span></div>
            <div><b data-count="84" data-suffix="%">0%</b><span>{$t('analytics_page.cohort.kpi3')}</span></div>
          </div>
        </div>
        <div class="g g-bot g-solid">
          <div class="g-head">
            <b>{$t('analytics_page.cohort.mock_head')}</b><span>{$t('analytics_page.cohort.mock_sub')}</span>
          </div>
          <div class="g-status">
            <div class="g-seg">
              <i style="--f:12;--c:#16a34a;--i:0"></i>
              <i style="--f:22;--c:#0542cc;--i:1"></i>
              <i style="--f:9;--c:#f59e0b;--i:2"></i>
              <i style="--f:5;--c:#e11d48;--i:3"></i>
            </div>
            <div class="g-legend">
              <span style="--c:#16a34a">{$t('analytics_page.cohort.l1')} <b>12</b></span>
              <span style="--c:#0542cc">{$t('analytics_page.cohort.l2')} <b>22</b></span>
              <span style="--c:#f59e0b">{$t('analytics_page.cohort.l3')} <b>9</b></span>
              <span style="--c:#e11d48">{$t('analytics_page.cohort.l4')} <b>5</b></span>
            </div>
            <div class="g-act">
              <span>{$t('analytics_page.cohort.overdue_msg')}</span>
              <button type="button" data-remind={$t('analytics_page.cohort.remind_done')}>
                {$t('analytics_page.cohort.remind_btn')}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div class="fc-body">
        <span class="fc-pill green">{$t('analytics_page.cohort.pill')}</span>
        <h3 class="fc-h">{$t('analytics_page.cohort.title')}</h3>
        <p class="fc-p">{$t('analytics_page.cohort.desc')}</p>
        <div class="fc-feat">
          <span class="fc-feat-l">{$t('use_cases.features_label')}</span>
          <ul>
            <li>{$t('analytics_page.cohort.f1')}</li>
            <li>{$t('analytics_page.cohort.f2')}</li>
            <li>{$t('analytics_page.cohort.f3')}</li>
            <li>{$t('analytics_page.cohort.f4')}</li>
            <li>{$t('analytics_page.cohort.f5')}</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="fc" data-rv>
      <div class="fc-media" style="--op:30% 40%">
        <img class="fc-bg" src="/home/images/onboarding.jpg" alt="" />
        <div class="g g-top">
          <div class="g-kpis">
            <div><b data-count="312" data-suffix="">0</b><span>{$t('analytics_page.course.kpi1')}</span></div>
            <div><b data-count="64" data-suffix="%">0%</b><span>{$t('analytics_page.course.kpi2')}</span></div>
            <div><b data-count="81" data-suffix="%">0%</b><span>{$t('analytics_page.course.kpi3')}</span></div>
          </div>
        </div>
        <div class="g g-bot g-solid">
          <div class="g-head">
            <b>{$t('analytics_page.course.mock_head')}</b><span>{$t('analytics_page.course.mock_sub')}</span>
          </div>
          <div class="g-drop">
            <i style="--h:100;--i:0"></i>
            <i style="--h:94;--i:1"></i>
            <i style="--h:89;--i:2"></i>
            <i style="--h:85;--i:3"></i>
            <i style="--h:81;--i:4"></i>
            <i style="--h:77;--i:5"></i>
            <i style="--h:50;--i:6" class="mark" data-l={$t('analytics_page.course.drop_label')}></i>
            <i style="--h:47;--i:7"></i>
            <i style="--h:45;--i:8"></i>
            <i style="--h:44;--i:9"></i>
          </div>
          <div class="g-dropx">
            {#each Array.from({ length: 10 }) as _, idx (idx)}
              <span>{locale === 'en' ? `L${idx + 1}` : `B${idx + 1}`}</span>
            {/each}
          </div>
        </div>
      </div>
      <div class="fc-body">
        <span class="fc-pill violet">{$t('analytics_page.course.pill')}</span>
        <h3 class="fc-h">{$t('analytics_page.course.title')}</h3>
        <p class="fc-p">{$t('analytics_page.course.desc')}</p>
        <div class="fc-feat">
          <span class="fc-feat-l">{$t('use_cases.features_label')}</span>
          <ul>
            <li>{$t('analytics_page.course.f1')}</li>
            <li>{$t('analytics_page.course.f2')}</li>
            <li>{$t('analytics_page.course.f3')}</li>
            <li>{$t('analytics_page.course.f4')}</li>
            <li>{$t('analytics_page.course.f5')}</li>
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
