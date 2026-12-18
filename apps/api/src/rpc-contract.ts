import { hc } from 'hono/client';
import { Hono } from '@api/utils/hono';
import { accountRouter } from '@api/routes/account';
import { activityRouter } from '@api/routes/activity';
import { agentRouter } from '@api/routes/agent';
import { cohortRouter } from '@api/routes/cohort';
import { communityRouter } from '@api/routes/community';
import { courseRouter } from '@api/routes/course';
import { dashRouter } from '@api/routes/dash';
import { marketingRouter } from '@api/routes/marketing';
import { orgComplianceRouter } from '@api/routes/compliance';
import { domainRouter } from '@api/routes/domain/domain';
import { hlsRouter } from '@api/routes/hls';
import { inviteRouter } from '@api/routes/invite';
import { jobsRouter } from '@api/routes/jobs';
import { learningPathRouter } from '@api/routes/learning-path';
import { licenseRouter } from '@api/routes/license';
import { mailRouter } from '@api/routes/mail';
import { mediaRouter } from '@api/routes/media';
import { notificationRouter } from '@api/routes/notification';
import { onboardingRouter } from '@api/routes/onboarding';
import { organizationRouter } from '@api/routes/organization';
import { organizationSsoRouter } from '@api/routes/organization/sso';
import { organizationTokenAuthRouter } from '@api/routes/organization/token-auth';
import { orgSiteOgRouter, publicCourseRouter, verifyRouter } from '@api/routes/org-site';
import { reportRouter } from '@api/routes/report';
import { ssoDiscoveryRouter } from '@api/routes/sso/discovery';
import { examRouter, examSittingRouter } from '@api/routes/exam';
import { analyticsRouter } from '@api/routes/analytics';
import { oauthRouter } from '@api/routes/oauth';
import { transcriptsRouter } from '@api/routes/transcripts';
import { unsplashRouter } from '@api/routes/unsplash/unsplash';

const accountRpc = new Hono().route('/account', accountRouter);
const activityRpc = new Hono().route('/activity', activityRouter);
const agentRpc = new Hono().route('/agent', agentRouter);
const cohortRpc = new Hono().route('/cohort', cohortRouter);
const communityRpc = new Hono().route('/community', communityRouter);
const courseRpc = new Hono().route('/course', courseRouter);
const dashRpc = new Hono().route('/dash', dashRouter);
const marketingRpc = new Hono().route('/marketing', marketingRouter);
const complianceRpc = new Hono().route('/compliance', orgComplianceRouter);
const domainRpc = new Hono().route('/domain', domainRouter);
const hlsRpc = new Hono().route('/hls', hlsRouter);
const inviteRpc = new Hono().route('/invite', inviteRouter);
const jobsRpc = new Hono().route('/jobs', jobsRouter);
const learningPathRpc = new Hono().route('/learning-path', learningPathRouter);
const licenseRpc = new Hono().route('/license', licenseRouter);
const mailRpc = new Hono().route('/mail', mailRouter);
const mediaRpc = new Hono().route('/media', mediaRouter);
const notificationsRpc = new Hono().route('/notifications', notificationRouter);
const onboardingRpc = new Hono().route('/onboarding', onboardingRouter);
const organizationRpc = new Hono().route('/organization', organizationRouter);
const organizationSsoRpc = new Hono().route('/organization/sso', organizationSsoRouter);
const organizationTokenAuthRpc = new Hono().route('/organization/token-auth', organizationTokenAuthRouter);
const orgSiteOgRpc = new Hono().route('/org-site/og', orgSiteOgRouter);
const publicCourseRpc = new Hono().route('/org-site/course', publicCourseRouter);
const verifyRpc = new Hono().route('/org-site/verify', verifyRouter);
const reportRpc = new Hono().route('/report', reportRouter);
const ssoRpc = new Hono().route('/sso', ssoDiscoveryRouter);
const examRpc = new Hono().route('/exam', examRouter);
const examSittingRpc = new Hono().route('/exam-sitting', examSittingRouter);
const analyticsRpc = new Hono().route('/analytics', analyticsRouter);
const oauthRpc = new Hono().route('/oauth', oauthRouter);
const transcriptsRpc = new Hono().route('/transcripts', transcriptsRouter);
const unsplashRpc = new Hono().route('/unsplash', unsplashRouter);

export type Client = ReturnType<typeof hc<typeof accountRpc>> &
  ReturnType<typeof hc<typeof activityRpc>> &
  ReturnType<typeof hc<typeof agentRpc>> &
  ReturnType<typeof hc<typeof cohortRpc>> &
  ReturnType<typeof hc<typeof communityRpc>> &
  ReturnType<typeof hc<typeof courseRpc>> &
  ReturnType<typeof hc<typeof dashRpc>> &
  ReturnType<typeof hc<typeof marketingRpc>> &
  ReturnType<typeof hc<typeof complianceRpc>> &
  ReturnType<typeof hc<typeof domainRpc>> &
  ReturnType<typeof hc<typeof hlsRpc>> &
  ReturnType<typeof hc<typeof inviteRpc>> &
  ReturnType<typeof hc<typeof jobsRpc>> &
  ReturnType<typeof hc<typeof learningPathRpc>> &
  ReturnType<typeof hc<typeof licenseRpc>> &
  ReturnType<typeof hc<typeof mailRpc>> &
  ReturnType<typeof hc<typeof mediaRpc>> &
  ReturnType<typeof hc<typeof notificationsRpc>> &
  ReturnType<typeof hc<typeof onboardingRpc>> &
  ReturnType<typeof hc<typeof organizationRpc>> &
  ReturnType<typeof hc<typeof organizationSsoRpc>> &
  ReturnType<typeof hc<typeof organizationTokenAuthRpc>> &
  ReturnType<typeof hc<typeof orgSiteOgRpc>> &
  ReturnType<typeof hc<typeof publicCourseRpc>> &
  ReturnType<typeof hc<typeof verifyRpc>> &
  ReturnType<typeof hc<typeof reportRpc>> &
  ReturnType<typeof hc<typeof ssoRpc>> &
  ReturnType<typeof hc<typeof examRpc>> &
  ReturnType<typeof hc<typeof examSittingRpc>> &
  ReturnType<typeof hc<typeof analyticsRpc>> &
  ReturnType<typeof hc<typeof oauthRpc>> &
  ReturnType<typeof hc<typeof transcriptsRpc>> &
  ReturnType<typeof hc<typeof unsplashRpc>>;
