<script>
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import { Button } from '@cio/ui/base/button';
  import { Empty } from '@cio/ui/custom/empty';
  import { ExternalLinkIcon, HomeIcon, HoverableItem } from '@cio/ui/custom/moving-icons';
  import { PRODUCT_HOSTS } from '@cio/utils/constants';
  import { t } from '$lib/utils/functions/translations';
  import LanguagePicker from '$features/ui/language-picker.svelte';
  import { MachineBrokenTrack, MachineRunnerBorder } from '@cio/ui/custom/animation';

  /** @type {import('@cio/ui/custom/animation').RunnerSnapshot} */
  let runnerState = $state({ status: 'idle', passed: 0, isNewRecord: false });

  const isPlaying = $derived(runnerState.status !== 'idle');
  const isNotFound = $derived(page.status === 404);
  const isOrgSite = $derived(Boolean(page.data.isOrgSite));

  console.error('Error message:', page.error?.message);
  console.error('Error page:', page.url);

  function goHome() {
    if (isOrgSite) {
      goto('/');
      return;
    }

    window.location.href = `https://${PRODUCT_HOSTS.marketing}`;
  }

  function continueLearning() {
    goto('/lms');
  }
</script>

<svelte:head>
  <title>{isNotFound ? $t('error_page.not_found_title') : $t('error_page.unexpected_title')}</title>
</svelte:head>

<!--
  The page a lost visitor lands on is the worst one to be unable to read, and until now it
  was the only screen in the product hardcoded to English.
-->
<div class="fixed top-3 right-3 z-30">
  <LanguagePicker variant="outline" />
</div>

{#snippet gameBorder()}
  <MachineRunnerBorder snapshot={runnerState} />
{/snippet}

{#snippet brokenTrack()}
  <div class="mx-auto w-full {isPlaying ? '' : 'h-72 max-w-[480px]'}" style:--machine-face="var(--background)">
    <MachineBrokenTrack onstatechange={(next) => (runnerState = next)} />
  </div>
{/snippet}

{#if isNotFound}
  <Empty
    title={$t('error_page.not_found_title')}
    description={$t('error_page.not_found_description')}
    variant="page"
    layout="full-page"
    showLogo={true}
    media={brokenTrack}
    size="lg"
    mediaOnly={isPlaying}
    overlay={isPlaying ? gameBorder : undefined}
  >
    <div class="flex items-center gap-2">
      {#if isOrgSite}
        <Button variant="link" onclick={continueLearning}>{$t('dashboard.continue_learning')}</Button>
      {/if}
      <HoverableItem>
        {#snippet children(isHovered)}
          <Button onclick={goHome}>
            <HomeIcon {isHovered} size={16} ariaHidden={true} />
            {$t('error_page.go_home')}
          </Button>
        {/snippet}
      </HoverableItem>
    </div>
  </Empty>
{:else}
  <Empty
    title={$t('error_page.unexpected_title')}
    description={$t('error_page.unexpected_description')}
    variant="page"
    layout="full-page"
    showLogo={true}
    media={brokenTrack}
    size="lg"
    mediaOnly={isPlaying}
    overlay={isPlaying ? gameBorder : undefined}
  >
    <div class="flex gap-2">
      <HoverableItem>
        {#snippet children(isHovered)}
          <Button href={`https://${PRODUCT_HOSTS.marketing}`} variant="secondary">
            <ExternalLinkIcon {isHovered} size={16} ariaHidden={true} />
            {$t('error_page.try_free_tools')}
          </Button>
        {/snippet}
      </HoverableItem>
      <HoverableItem>
        {#snippet children(isHovered)}
          <Button onclick={goHome}>
            <HomeIcon {isHovered} size={16} ariaHidden={true} />
            {$t('error_page.go_home')}
          </Button>
        {/snippet}
      </HoverableItem>
    </div>
  </Empty>
{/if}
