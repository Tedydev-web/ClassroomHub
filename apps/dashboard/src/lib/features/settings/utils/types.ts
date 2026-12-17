import { classroomhub, type InferResponseType } from '$lib/utils/services/api';

export type UpdateProfileRequest = typeof classroomhub.account.profile.$put;
export type UpdateProfileSuccess = Extract<InferResponseType<UpdateProfileRequest>, { success: true }>;
export type UpdateProfileResponseProfile = UpdateProfileSuccess['profile'];

export type GetUsageRequest = typeof classroomhub.agent.usage.$get;
export type GetPurchasedRequest = (typeof classroomhub.agent.usage)['purchased']['$get'];
export type GetLeaderboardRequest = (typeof classroomhub.agent.usage)['leaderboard']['$get'];

type GetUsageSuccess = Extract<InferResponseType<GetUsageRequest>, { success: true }>;
type GetPurchasedSuccess = Extract<InferResponseType<GetPurchasedRequest>, { success: true }>;
type GetLeaderboardSuccess = Extract<InferResponseType<GetLeaderboardRequest>, { success: true }>;

export type AiUsageData = GetUsageSuccess['data'];
export type PurchasedSummaryData = GetPurchasedSuccess['data'];
export type LeaderboardData = GetLeaderboardSuccess['data'];
export type LeaderboardEntry = LeaderboardData['entries'][number];

export type GetMemberEmailNotificationsRequest =
  (typeof classroomhub.organization.member)['email-notifications']['$get'];
export type UpdateMemberEmailNotificationsRequest =
  (typeof classroomhub.organization.member)['email-notifications']['$put'];

export type GetMemberEmailNotificationsSuccess = Extract<
  InferResponseType<GetMemberEmailNotificationsRequest>,
  { success: true }
>;
export type MemberEmailNotificationPreferences = GetMemberEmailNotificationsSuccess['data'];

export type BillingPortalAccess =
  | { status: 'allowed'; customerId: string }
  | { status: 'forbidden' }
  | { status: 'no-customer' };

export type TeamMemberStatusTab = 'all' | 'active' | 'pending';
export type TeamMemberRoleFilter = 'all' | 'admin' | 'tutor';

export interface FeaturedPathItem {
  id: string;
  name: string;
  coverImage: string;
}

/** Featured learning paths picked in the landing page editor and not saved yet. */
export interface FeaturedPathsDraft {
  siteName: string;
  paths: FeaturedPathItem[];
}
