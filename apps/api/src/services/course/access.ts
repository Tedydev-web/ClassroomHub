import { ContentType, ROLE } from '@cio/utils/constants';
import { assertStudentCanAccessContent } from '@cio/core/services/course/progression';
import { ensureProgramCourseAccess } from '@cio/core/services/course/course';
import { exerciseBelongsToCourse } from '@cio/db/queries/course/certification-exercise';
import { getCourseById, getCourseProgress } from '@cio/db/queries/course/course';
import { resolveViewerExerciseAccess } from '@cio/db/queries/exercise';
import {
  getCourseProgramAccess,
  isCourseTeamMemberOrOrgAdmin,
  isUserCourseMemberOrOrgAdmin
} from '@cio/db/queries/group';
import { getLessonById } from '@cio/db/queries/lesson';
import { AppError, ErrorCodes } from '@api/utils/errors';
import { getCachedCourseContentItemsForStudentAccessCheck } from '@api/utils/redis/course-content-cache';

const DEFAULT_CONTENT_GROUPING = true;

/**
 * Whether a profile can open a course: group member, org admin, or a member of
 * a program that includes it. Backfills program members into the course group,
 * and throws when that backfill is blocked.
 */
export async function canProfileOpenCourse(courseId: string, profileId: string): Promise<boolean> {
  if (await isUserCourseMemberOrOrgAdmin(courseId, profileId)) {
    return true;
  }

  return Boolean(await ensureProgramCourseAccess(courseId, profileId));
}

/**
 * Read-only counterpart of `canProfileOpenCourse`: never backfills and never
 * throws on the student limit.
 */
export async function canProfileReachCourse(courseId: string, profileId: string): Promise<boolean> {
  if (await isUserCourseMemberOrOrgAdmin(courseId, profileId)) {
    return true;
  }

  const programAccess = await getCourseProgramAccess(courseId, profileId);

  return Boolean(programAccess?.organizationId);
}

/**
 * Blocks a STUDENT-role member from reading an unpublished course at all
 * (individual content, listings, everything). Non-student roles (tutor/admin
 * authoring the course) and courses that don't resolve are left untouched.
 */
export async function assertEnrolledStudentCourseAccess(params: {
  courseId: string;
  profileId: string;
}): Promise<void> {
  const [courseRow, progress] = await Promise.all([
    getCourseById(params.courseId),
    getCourseProgress(params.courseId, params.profileId)
  ]);

  const course = courseRow[0];
  if (!course) return;

  if (progress.roleId === ROLE.STUDENT && !course.isPublished) {
    throw new AppError('Course not found', ErrorCodes.COURSE_NOT_FOUND, 404);
  }
}

export async function assertEnrolledStudentContentAccess(params: {
  courseId: string;
  profileId: string;
  contentId: string;
  type: ContentType.Lesson | ContentType.Exercise;
}): Promise<void> {
  if (params.type === ContentType.Exercise) {
    const belongsToCourse = await exerciseBelongsToCourse(params.contentId, params.courseId);
    if (!belongsToCourse) {
      throw new AppError('Exercise not found', ErrorCodes.EXERCISE_NOT_FOUND, 404);
    }
  } else {
    const lesson = await getLessonById(params.contentId);
    if (!lesson || lesson.courseId !== params.courseId) {
      throw new AppError('Lesson not found', ErrorCodes.LESSON_NOT_FOUND, 404);
    }
  }

  const isTeamMember = await isCourseTeamMemberOrOrgAdmin(params.courseId, params.profileId);
  if (isTeamMember) return;

  const [courseRow, progress, contentItems] = await Promise.all([
    getCourseById(params.courseId),
    getCourseProgress(params.courseId, params.profileId),
    getCachedCourseContentItemsForStudentAccessCheck(params.courseId, params.profileId)
  ]);

  const course = courseRow[0];
  if (!course) return;

  if (progress.roleId === ROLE.STUDENT && !course.isPublished) {
    throw new AppError('Course not found', ErrorCodes.COURSE_NOT_FOUND, 404);
  }

  if (params.type === ContentType.Exercise) {
    const access = await resolveViewerExerciseAccess(params.courseId, params.contentId, params.profileId);
    if (!access.hasAccess) {
      throw new AppError('Exercise is not assigned to this student', ErrorCodes.EXERCISE_NOT_ASSIGNED, 403);
    }
  }

  const isContentGroupingEnabled = course.metadata?.isContentGroupingEnabled ?? DEFAULT_CONTENT_GROUPING;
  const progressionMode = course.metadata?.progressionMode ?? 'free';

  await assertStudentCanAccessContent({
    courseId: params.courseId,
    profileId: params.profileId,
    roleId: progress.roleId,
    contentId: params.contentId,
    type: params.type,
    progressionMode,
    contentRows: contentItems,
    isContentGroupingEnabled
  });
}
