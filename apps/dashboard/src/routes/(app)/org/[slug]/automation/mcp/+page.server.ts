import type {
  GetOAuthConfigSuccess,
  ListAutomationKeysSuccess,
  ListConnectedAppsSuccess
} from '$features/automation/utils/types';
import { classroomhub, getApiHeaders } from '$lib/utils/services/api';
import { safeServerApi } from '$lib/utils/services/api/server';

export const load = async ({ parent, cookies }) => {
  const { orgId } = await parent();
  if (!orgId) return { keys: [], connectedApps: [], mcpUrl: '' };
  const headers = getApiHeaders(cookies, orgId);
  const [keysResult, connectedAppsResult, configResult] = await Promise.all([
    safeServerApi<ListAutomationKeysSuccess>(() =>
      classroomhub.organization.automation.keys.$get({ query: { type: 'mcp' } }, headers)
    ),
    safeServerApi<ListConnectedAppsSuccess>(() =>
      classroomhub.organization.automation['connected-apps'].$get({}, headers)
    ),
    safeServerApi<GetOAuthConfigSuccess>(() => classroomhub.oauth.config.$get({}, headers))
  ]);
  return {
    keys: keysResult.ok ? keysResult.body.data : [],
    connectedApps: connectedAppsResult.ok ? connectedAppsResult.body.data : [],
    mcpUrl: configResult.ok ? configResult.body.data.mcpUrl : ''
  };
};
