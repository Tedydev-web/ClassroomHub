import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  exerciseBelongsToCourse: vi.fn(),
  getCourseById: vi.fn(),
  getCourseMemberAccess: vi.fn(),
  getUserCourseRole: vi.fn(),
  getCourseContentItems: vi.fn(),
  resolveViewerExerciseAccess: vi.fn(),
  assertCourseNotLockedForStudent: vi.fn(),
  isCourseClosedByUnpublishedPaths: vi.fn(),
  assertStudentCanAccessContent: vi.fn()
}));

vi.mock('@cio/db/queries/course/certification-exercise', () => ({
  exerciseBelongsToCourse: mocks.exerciseBelongsToCourse
}));
vi.mock('@cio/db/queries/course/course', () => ({
  getCourseById: mocks.getCourseById
}));
vi.mock('@api/utils/redis/course-content-cache', () => ({
  getCachedCourseContentItemsForStudentAccessCheck: mocks.getCourseContentItems
}));
vi.mock('@cio/db/queries/exercise', () => ({ resolveViewerExerciseAccess: mocks.resolveViewerExerciseAccess }));
vi.mock('@cio/db/queries/group', () => ({
  getCourseMemberAccess: mocks.getCourseMemberAccess,
  getUserCourseRole: mocks.getUserCourseRole
}));
vi.mock('@api/services/learning-path', () => ({
  assertCourseNotLockedForStudent: mocks.assertCourseNotLockedForStudent
}));
vi.mock('@cio/core/services/course/course', () => ({
  ensureProgramCourseAccess: vi.fn(),
  isCourseClosedByUnpublishedPaths: mocks.isCourseClosedByUnpublishedPaths
}));
vi.mock('@cio/core/services/course/progression', () => ({
  assertStudentCanAccessContent: mocks.assertStudentCanAccessContent
}));

import { ContentType } from '@cio/utils/constants';
import { ErrorCodes } from '@api/utils/errors';
import { assertEnrolledStudentContentAccess } from './access';

const accessParams: Parameters<typeof assertEnrolledStudentContentAccess>[0] = {
  courseId: 'course-a',
  profileId: 'profile-a',
  contentId: 'exercise-b',
  type: ContentType.Exercise
};

describe('assertEnrolledStudentContentAccess', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('rejects a cross-course exercise before applying the team-member bypass', async () => {
    mocks.exerciseBelongsToCourse.mockResolvedValue(false);
    mocks.getCourseMemberAccess.mockResolvedValue({
      isMember: true,
      isTeamMemberOrAdmin: true,
      hasLiveGrant: false
    });

    await expect(assertEnrolledStudentContentAccess(accessParams)).rejects.toMatchObject({
      statusCode: 404,
      code: ErrorCodes.EXERCISE_NOT_FOUND
    });
    expect(mocks.getCourseMemberAccess).not.toHaveBeenCalled();
  });

  it('allows a team member only after course ownership is verified', async () => {
    mocks.exerciseBelongsToCourse.mockResolvedValue(true);
    mocks.getCourseMemberAccess.mockResolvedValue({
      isMember: true,
      isTeamMemberOrAdmin: true,
      hasLiveGrant: false
    });

    await expect(assertEnrolledStudentContentAccess(accessParams)).resolves.toBeUndefined();
    expect(mocks.getCourseById).not.toHaveBeenCalled();
    expect(mocks.resolveViewerExerciseAccess).not.toHaveBeenCalled();
  });

  it('returns the assignment-specific denial for an unassigned student', async () => {
    mocks.exerciseBelongsToCourse.mockResolvedValue(true);
    mocks.getCourseMemberAccess.mockResolvedValue({
      isMember: true,
      isTeamMemberOrAdmin: false,
      hasLiveGrant: true
    });
    mocks.getCourseById.mockResolvedValue([{ id: accessParams.courseId, isPublished: true, metadata: {} }]);
    mocks.getUserCourseRole.mockResolvedValue(3);
    mocks.isCourseClosedByUnpublishedPaths.mockResolvedValue(false);
    mocks.getCourseContentItems.mockResolvedValue([]);
    mocks.resolveViewerExerciseAccess.mockResolvedValue({
      groupMemberId: 'member-a',
      roleId: 3,
      hasAccess: false
    });

    await expect(assertEnrolledStudentContentAccess(accessParams)).rejects.toMatchObject({
      statusCode: 403,
      code: ErrorCodes.EXERCISE_NOT_ASSIGNED
    });
  });
});
