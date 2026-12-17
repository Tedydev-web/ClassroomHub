import type { TAgentCreditPurchase, TAgentCreditRefund } from '@cio/utils/validation/agent';

import { classroomhub, type InferResponseType } from '$lib/utils/services/api';
import { getApiKeyHeaders, safeServerApi } from '$lib/utils/services/api/server';

type RecordPurchaseRequest = typeof classroomhub.agent.credits.purchase.$post;
type RefundPurchaseRequest = typeof classroomhub.agent.credits.refund.$post;
type RecordPurchaseSuccess = Extract<InferResponseType<RecordPurchaseRequest>, { success: true }>;

export class CreditPurchaseApiServer {
  /**
   * Record a token-pack purchase from the Polar webhook (server-side, API key auth).
   */
  static async recordPurchase(params: TAgentCreditPurchase) {
    const result = await safeServerApi<RecordPurchaseSuccess>(() =>
      classroomhub.agent.credits.purchase.$post({ json: params }, getApiKeyHeaders())
    );

    if (!result.ok) {
      console.error('Error recording credit purchase (server):', result);
      return null;
    }

    return result.body.data;
  }

  /**
   * Take a refunded token pack's credits back (server-side, API key auth).
   */
  static async refundPurchase(params: TAgentCreditRefund) {
    const result = await safeServerApi<Extract<InferResponseType<RefundPurchaseRequest>, { success: true }>>(() =>
      classroomhub.agent.credits.refund.$post({ json: params }, getApiKeyHeaders())
    );

    if (!result.ok) {
      console.error('Error refunding credit purchase (server):', result);
      return null;
    }

    return result.body.data;
  }
}
