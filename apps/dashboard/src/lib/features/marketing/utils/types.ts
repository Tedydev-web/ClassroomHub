import { classroomhub, type InferResponseType } from '$lib/utils/services/api';

export type LandingStatsRequest = (typeof classroomhub.marketing)['landing-stats']['$get'];
export type CountryBreakdownRequest = (typeof classroomhub.marketing)['country-breakdown']['$get'];
export type CourseFunnelRequest = (typeof classroomhub.marketing)['course-funnel']['$get'];
export type PopularTypesRequest = (typeof classroomhub.marketing)['popular-types']['$get'];
export type TopCoursesRequest = (typeof classroomhub.marketing)['top-courses']['$get'];

export type LandingStatsSuccess = Extract<InferResponseType<LandingStatsRequest>, { success: true }>;
export type CountryBreakdownSuccess = Extract<InferResponseType<CountryBreakdownRequest>, { success: true }>;
export type CourseFunnelSuccess = Extract<InferResponseType<CourseFunnelRequest>, { success: true }>;
export type PopularTypesSuccess = Extract<InferResponseType<PopularTypesRequest>, { success: true }>;
export type TopCoursesSuccess = Extract<InferResponseType<TopCoursesRequest>, { success: true }>;

export type LandingStatsData = LandingStatsSuccess['data'];
export type CountryBreakdownData = CountryBreakdownSuccess['data'];
export type CourseFunnelData = CourseFunnelSuccess['data'];
export type PopularTypesData = PopularTypesSuccess['data'];
export type TopCoursesData = TopCoursesSuccess['data'];

export type AnalyticsRange = 7 | 30 | 90;
