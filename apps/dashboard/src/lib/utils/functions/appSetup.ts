import { PUBLIC_IS_SELFHOSTED } from '$env/static/public';
import { initPosthog, type PosthogBootstrapUser } from '$lib/utils/services/posthog';
import { initUmami } from '$lib/utils/services/umami';
import { initUserJot } from '$lib/utils/services/userjot';
import { licenseApi } from '$features/license/api/license.svelte';
import { isSelfOwnedDeployment } from '$lib/utils/deployment';

let isTrackingInitialized = false;

function setupTracking(user?: PosthogBootstrapUser) {
  if (isTrackingInitialized) return;
  isTrackingInitialized = true;

  initPosthog(user);
  initUmami();
}

export function setupAnalytics(user?: PosthogBootstrapUser, isOrgSite = false) {
  if (isSelfOwnedDeployment) return;

  initUserJot(isOrgSite);
  setupTracking(user);
}

export function setupCloudAnalytics(user?: PosthogBootstrapUser, isOrgSite = false) {
  if (PUBLIC_IS_SELFHOSTED !== 'true' && !isSelfOwnedDeployment) {
    setupAnalytics(user, isOrgSite);
  }
}

export function setupAnalyticsBasedOnLicense(user?: PosthogBootstrapUser, isOrgSite = false) {
  if (isSelfOwnedDeployment) return;

  initUserJot(isOrgSite);

  if (licenseApi.hasAccess('no-tracking')) {
    return;
  }

  setupTracking(user);
}
