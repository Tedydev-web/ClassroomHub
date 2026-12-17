<script lang="ts">
  import { SALES_EMAIL } from '@cio/utils/constants';
  import { t } from '$lib/i18n';
</script>

<section class="fx" id="create" aria-label={$t('home.cta.aria')}>
  <div class="fx-copy">
    <h2 class="h2" data-split data-rv>
      {$t('home.cta.line1')}<br />
      {$t('home.cta.line2')}<br /> <span class="tone">{$t('home.cta.tone')}</span>
    </h2>
    <p class="sub" data-in data-rv>{$t('home.cta.sub')}</p>
    <div class="fx-ctas" data-in data-rv>
      <a class="btn btn-blue btn-lg" href="/signup">{$t('nav.start_free')}</a>
      <a class="btn btn-line btn-lg" href="mailto:{SALES_EMAIL}?subject=ClassroomHub%20Demo"
        >{$t('nav.contact_sales')}</a
      >
    </div>
  </div>
  <div class="fx-stage" id="fx-stage" role="img" aria-label={$t('home.cta.stage_aria')}>
    <svg class="fx-svg" id="fx-svg" aria-hidden="true"></svg>
    <span class="fx-tip" id="fx-tip"></span>
  </div>
</section>
