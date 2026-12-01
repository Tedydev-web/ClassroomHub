import { BaseApiWithErrors, classroomhub } from '$lib/utils/services/api';
import type { TCreateCohortGoal, TUpdateCohortGoal } from '@cio/utils/validation/cohort';
import type {
  GoalsOverviewRow,
  MyGoalAssignment,
  CohortGoal,
  RemindOverdueGoalsRequest,
  RemindOverdueGoalsResult
} from '../utils/types';
import { snackbar } from '$features/ui/snackbar/store';
import { t } from '$lib/utils/functions/translations';
import { currentOrg } from '$lib/utils/store/org';
import { get } from 'svelte/store';

class CohortGoalApi extends BaseApiWithErrors {
  goalsByCohortId = $state<Record<string, CohortGoal[]>>({});
  myGoals = $state<MyGoalAssignment[]>([]);
  overviewRows = $state<GoalsOverviewRow[]>([]);
  loadedCohortId = $state<string | null>(null);

  goalsFor(cohortId: string): CohortGoal[] {
    return this.goalsByCohortId[cohortId] ?? [];
  }

  async listGoals(cohortId: string, force = false) {
    if (!force && this.goalsByCohortId[cohortId] && this.loadedCohortId === cohortId) return;

    await this.execute<(typeof classroomhub.cohort)[':cohortId']['goals']['$get']>({
      requestFn: () => classroomhub.cohort[':cohortId'].goals.$get({ param: { cohortId } }),
      onSuccess: (res) => {
        this.goalsByCohortId = { ...this.goalsByCohortId, [cohortId]: res.data };
        this.loadedCohortId = cohortId;
      },
      logContext: 'listCohortGoals'
    });
  }

  async createGoal(cohortId: string, data: TCreateCohortGoal): Promise<boolean> {
    let ok = false;

    await this.execute<(typeof classroomhub.cohort)[':cohortId']['goals']['$post']>({
      requestFn: () => classroomhub.cohort[':cohortId'].goals.$post({ param: { cohortId }, json: data }),
      onSuccess: async () => {
        await this.listGoals(cohortId, true);
        snackbar.success(t.get('cohorts.goals.created') || 'Goal created');
        ok = true;
      },
      logContext: 'createCohortGoal'
    });

    return ok;
  }

  async updateGoal(cohortId: string, goalId: string, data: TUpdateCohortGoal): Promise<boolean> {
    let ok = false;

    await this.execute<(typeof classroomhub.cohort)[':cohortId']['goals'][':goalId']['$put']>({
      requestFn: () =>
        classroomhub.cohort[':cohortId'].goals[':goalId'].$put({
          param: { cohortId, goalId },
          json: data
        }),
      onSuccess: async () => {
        await this.listGoals(cohortId, true);
        snackbar.success(t.get('cohorts.goals.updated') || 'Goal updated');
        ok = true;
      },
      logContext: 'updateCohortGoal'
    });

    return ok;
  }

  async deleteGoal(cohortId: string, goalId: string): Promise<boolean> {
    let ok = false;

    await this.execute<(typeof classroomhub.cohort)[':cohortId']['goals'][':goalId']['$delete']>({
      requestFn: () =>
        classroomhub.cohort[':cohortId'].goals[':goalId'].$delete({
          param: { cohortId, goalId }
        }),
      onSuccess: async () => {
        await this.listGoals(cohortId, true);
        snackbar.success(t.get('cohorts.goals.deleted') || 'Goal deleted');
        ok = true;
      },
      logContext: 'deleteCohortGoal'
    });

    return ok;
  }

  async evaluateGoal(cohortId: string, goalId: string): Promise<boolean> {
    let ok = false;

    await this.execute<(typeof classroomhub.cohort)[':cohortId']['goals'][':goalId']['evaluate']['$post']>({
      requestFn: () =>
        classroomhub.cohort[':cohortId'].goals[':goalId'].evaluate.$post({
          param: { cohortId, goalId }
        }),
      onSuccess: async () => {
        await this.listGoals(cohortId, true);
        ok = true;
      },
      logContext: 'evaluateCohortGoal'
    });

    return ok;
  }

  async listMyGoals() {
    await this.execute<typeof classroomhub.cohort.my.goals.$get>({
      requestFn: () => classroomhub.cohort.my.goals.$get({}),
      onSuccess: (res) => {
        this.myGoals = res.data;
      },
      logContext: 'listMyGoals'
    });
  }

  async listOverview() {
    const org = get(currentOrg);
    if (!org.id) return;

    await this.execute<typeof classroomhub.cohort.goals.overview.$get>({
      requestFn: () => classroomhub.cohort.goals.overview.$get({ query: { organizationId: org.id } }),
      onSuccess: (res) => {
        this.overviewRows = res.data.goals;
      },
      logContext: 'listGoalsOverview'
    });
  }

  /**
   * Emails overdue learners on the cohort's active goals now: everyone, one course's goals, or one learner.
   * `truncated` says more overdue learners exist than one send covers, so the caller can ask for a narrower target.
   */
  async remindOverdue(
    cohortId: string,
    target: { courseId?: string | null; profileId?: string }
  ): Promise<RemindOverdueGoalsResult> {
    const toastId = snackbar.loading(t.get('snackbar.analytics.reminders_sending'));
    const courseId = target.courseId ?? undefined;

    const response = await this.execute<RemindOverdueGoalsRequest>({
      requestFn: () =>
        classroomhub.cohort[':cohortId']['goal-assignments']['remind-overdue'].$post({
          param: { cohortId },
          json: { courseId, profileId: target.profileId }
        }),
      logContext: 'sending overdue cohort goal reminders',
      onSuccess: (result) => {
        const { enqueued, truncated } = result.data;
        if (enqueued === 0) {
          snackbar.info('snackbar.analytics.reminder_not_sent', toastId);
          return;
        }

        if (truncated) {
          snackbar.info(t.get('snackbar.analytics.reminders_truncated', { count: enqueued }), toastId);
          return;
        }

        snackbar.success(t.get('snackbar.analytics.reminders_sent', { count: enqueued }), toastId);
      },
      onError: () => snackbar.error('snackbar.analytics.reminder_failed', toastId)
    });

    return response?.data ?? { enqueued: 0, skipped: 0, truncated: false };
  }
}

export const cohortGoalApi = new CohortGoalApi();
