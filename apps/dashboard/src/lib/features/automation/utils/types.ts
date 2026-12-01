import type { TZapierAppCategory, TZapierRecipeStep } from '@cio/utils/constants/zapier';
import { classroomhub, type InferRequestType, type InferResponseType } from '$lib/utils/services/api';

export type ListAutomationKeysRequest = (typeof classroomhub.organization)['automation']['keys']['$get'];
export type GetAutomationUsageRequest = (typeof classroomhub.organization)['automation']['usage']['$get'];
export type CreateAutomationKeyRequest = (typeof classroomhub.organization)['automation']['keys']['$post'];
export type RevokeAutomationKeyRequest = (typeof classroomhub.organization)['automation']['keys'][':keyId']['$delete'];
export type RotateAutomationKeyRequest =
  (typeof classroomhub.organization)['automation']['keys'][':keyId']['rotate']['$post'];

export type ListConnectedAppsRequest = (typeof classroomhub.organization)['automation']['connected-apps']['$get'];
export type RevokeConnectedAppRequest =
  (typeof classroomhub.organization)['automation']['connected-apps'][':consentId']['$delete'];
export type GetOAuthConfigRequest = typeof classroomhub.oauth.config.$get;

export type ListAutomationKeysSuccess = Extract<InferResponseType<ListAutomationKeysRequest>, { success: true }>;
export type GetAutomationUsageSuccess = Extract<InferResponseType<GetAutomationUsageRequest>, { success: true }>;
export type CreateAutomationKeySuccess = Extract<InferResponseType<CreateAutomationKeyRequest>, { success: true }>;
export type RevokeAutomationKeySuccess = Extract<InferResponseType<RevokeAutomationKeyRequest>, { success: true }>;
export type RotateAutomationKeySuccess = Extract<InferResponseType<RotateAutomationKeyRequest>, { success: true }>;

export type ListConnectedAppsSuccess = Extract<InferResponseType<ListConnectedAppsRequest>, { success: true }>;
export type GetOAuthConfigSuccess = Extract<InferResponseType<GetOAuthConfigRequest>, { success: true }>;

export type ConnectedApp = ListConnectedAppsSuccess['data'][number];
export type AutomationKey = ListAutomationKeysSuccess['data'][number];
export type AutomationKeyType = AutomationKey['type'];
export type CreatableAutomationKeyType = InferRequestType<CreateAutomationKeyRequest>['json']['type'];
export type AutomationUsage = GetAutomationUsageSuccess['data'];

export type ListWebhooksRequest = (typeof classroomhub.organization)['webhooks']['$get'];
export type CreateWebhookRequest = (typeof classroomhub.organization)['webhooks']['$post'];
export type UpdateWebhookRequest = (typeof classroomhub.organization)['webhooks'][':webhookId']['$put'];
export type DeleteWebhookRequest = (typeof classroomhub.organization)['webhooks'][':webhookId']['$delete'];
export type RegenerateWebhookSecretRequest =
  (typeof classroomhub.organization)['webhooks'][':webhookId']['secret']['$post'];
export type SendTestWebhookRequest = (typeof classroomhub.organization)['webhooks'][':webhookId']['test']['$post'];
export type ListWebhookDeliveriesRequest =
  (typeof classroomhub.organization)['webhooks'][':webhookId']['deliveries']['$get'];
export type GetWebhookDeliveryRequest =
  (typeof classroomhub.organization)['webhooks'][':webhookId']['deliveries'][':deliveryId']['$get'];
export type RedeliverWebhookRequest =
  (typeof classroomhub.organization)['webhooks'][':webhookId']['deliveries'][':deliveryId']['redeliver']['$post'];

export type ListWebhooksSuccess = Extract<InferResponseType<ListWebhooksRequest>, { success: true }>;
export type CreateWebhookSuccess = Extract<InferResponseType<CreateWebhookRequest>, { success: true }>;
export type ListWebhookDeliveriesSuccess = Extract<InferResponseType<ListWebhookDeliveriesRequest>, { success: true }>;
export type GetWebhookDeliverySuccess = Extract<InferResponseType<GetWebhookDeliveryRequest>, { success: true }>;

export type Webhook = ListWebhooksSuccess['data'][number];
export type WebhookHealth = Webhook['health'];
export type WebhookEventMode = Webhook['eventMode'];
export type WebhookDeliverySummary = ListWebhookDeliveriesSuccess['data'][number];
export type WebhookDeliveryStatus = WebhookDeliverySummary['status'];
export type WebhookDeliveryPagination = ListWebhookDeliveriesSuccess['pagination'];
export type WebhookDeliveryDetail = GetWebhookDeliverySuccess['data'];

export type WebhookFormFields = {
  name: string;
  payloadUrl: string;
  secret: string;
  verifySsl: boolean;
  eventMode: WebhookEventMode;
  eventTypes: string[];
  isActive: boolean;
};

export type GetZapierOverviewRequest = (typeof classroomhub.organization)['automation']['zapier']['$get'];
export type RedeliverZapierTriggersRequest =
  (typeof classroomhub.organization)['automation']['zapier']['triggers']['redeliver']['$post'];
export type GetZapierOverviewSuccess = Extract<InferResponseType<GetZapierOverviewRequest>, { success: true }>;
export type ZapierOverview = GetZapierOverviewSuccess['data'];
export type RedeliverZapierTriggersSuccess = Extract<
  InferResponseType<RedeliverZapierTriggersRequest>,
  { success: true }
>;
export type RedeliverZapierTriggersResult = RedeliverZapierTriggersSuccess['data'];
export type ZapierConnection = ZapierOverview['connections'][number];
export type ZapierTrigger = ZapierConnection['triggers'][number];

export type ZapierAppCategory = TZapierAppCategory;
export type ZapierDirectoryCategory = ZapierAppCategory | 'all';

export type ZapierDirectoryState = {
  query: string;
  category: ZapierDirectoryCategory;
};

export type ZapierDirectoryCounts = {
  all: number;
  categories: Record<ZapierAppCategory, number>;
};

export type ZapierZapStep = TZapierRecipeStep;

export type ZapierAccess = 'read_write' | 'read_only';
