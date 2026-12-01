import { classroomhub, type InferResponseType } from '$lib/utils/services/api';

export type GetPendingInvitesRequest = typeof classroomhub.account.invites.$get;
type GetPendingInvitesResponse = Extract<InferResponseType<GetPendingInvitesRequest>, { success: true }>;
export type PendingOrgInvites = GetPendingInvitesResponse['data'];
export type PendingOrgInviteItem = PendingOrgInvites[number];

export type AcceptOrgInviteRequest = (typeof classroomhub.invite.organization)[':inviteId']['accept-by-id']['$post'];

/**
 * Minimum an invite needs for the accept modal. Structural on purpose: both the
 * account-scoped notification list and the org-scoped tenant-site flow satisfy it.
 */
export type AcceptableOrgInvite = {
  id: string;
  email: string | null;
  roleId: number;
  roleLabel: string;
  organization: { name: string; siteName: string };
};

export type GetPendingCourseInvitesRequest = (typeof classroomhub.account)['course-invites']['$get'];
type GetPendingCourseInvitesResponse = Extract<InferResponseType<GetPendingCourseInvitesRequest>, { success: true }>;
export type PendingCourseInviteItem = GetPendingCourseInvitesResponse['data'][number];

export type AcceptCourseInviteRequest = (typeof classroomhub.invite.student)[':inviteId']['accept-by-id']['$post'];
