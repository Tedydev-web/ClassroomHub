<script lang="ts">
  import { McpAutomationPage } from '$features/automation/pages';
  import { automationApi } from '$features/automation/api/automation.svelte';
  import { VideoGuideButton } from '@cio/ui/custom/video-guide';
  import { VIDEO_GUIDES, VIDEO_GUIDES_ENABLED } from '$features/video-guide/utils/video-guide-utils';
  import { t } from '$lib/utils/functions/translations';
  import * as Page from '@cio/ui/base/page';

  let { data } = $props();
  $effect(() => {
    automationApi.keys = data.keys;
    automationApi.connectedApps = data.connectedApps;
    automationApi.mcpUrl = data.mcpUrl;
    automationApi.isFetched = true;
  });
</script>

<svelte:head><title>{t.get('automation.tabs.mcp')} - ClassroomHub</title></svelte:head>
<Page.Header>
  <Page.HeaderContent>
    <Page.Title>{$t('automation.tabs.mcp')}</Page.Title>
    <Page.Subtitle>{$t('automation.mcp.page_subtitle')}</Page.Subtitle>
  </Page.HeaderContent>
  {#if VIDEO_GUIDES_ENABLED}
    <Page.Action>
      <VideoGuideButton
        videoId={VIDEO_GUIDES.connectClaude.videoId}
        title={$t(VIDEO_GUIDES.connectClaude.titleKey)}
        label={$t('video_guide.watch_video')}
        closeLabel={$t('video_guide.close')}
        testId="mcp-watch-video"
      />
    </Page.Action>
  {/if}
</Page.Header>
<Page.Body>{#snippet child()}<McpAutomationPage />{/snippet}</Page.Body>
