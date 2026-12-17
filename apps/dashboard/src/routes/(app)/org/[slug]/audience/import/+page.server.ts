import { classroomhub, getApiHeaders, type InferResponseType } from '$lib/utils/services/api';
import { safeServerApi } from '$lib/utils/services/api/server';

type GetOrganizationCoursesRequest = typeof classroomhub.organization.courses.$get;
type GetOrganizationCoursesSuccess = Extract<InferResponseType<GetOrganizationCoursesRequest>, { success: true }>;

type GetCohortsRequest = typeof classroomhub.cohort.$get;
type GetCohortsSuccess = Extract<InferResponseType<GetCohortsRequest>, { success: true }>;

type ListPathsRequest = (typeof classroomhub)['learning-path']['$get'];
type ListPathsSuccess = Extract<InferResponseType<ListPathsRequest>, { success: true }>;

export const load = async ({ parent, cookies }) => {
  const { orgId } = await parent();

  if (!orgId) {
    return {
      courses: [],
      cohorts: [],
      paths: []
    };
  }

  const [coursesResult, cohortsResult, pathsResult] = await Promise.all([
    safeServerApi<GetOrganizationCoursesSuccess>(() =>
      classroomhub.organization.courses.$get({ query: {} }, getApiHeaders(cookies, orgId))
    ),
    safeServerApi<GetCohortsSuccess>(() =>
      classroomhub.cohort.$get({ query: { organizationId: orgId } }, getApiHeaders(cookies, orgId))
    ),
    safeServerApi<ListPathsSuccess>(() =>
      classroomhub['learning-path'].$get(
        { query: { organizationId: orgId, page: String(1), limit: String(100) } },
        getApiHeaders(cookies, orgId)
      )
    )
  ]);

  const pathsBody = pathsResult.ok ? pathsResult.body : null;

  return {
    courses: coursesResult.ok ? coursesResult.body.data : [],
    cohorts: cohortsResult.ok ? cohortsResult.body.data : [],
    paths: pathsBody && Array.isArray(pathsBody.data) ? pathsBody.data : []
  };
};
