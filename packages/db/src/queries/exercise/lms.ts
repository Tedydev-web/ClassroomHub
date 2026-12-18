import * as schema from '@db/schema';
import { and, eq, inArray, isNull, or, sql } from 'drizzle-orm';
import { db } from '@db/drizzle';
import { getExerciseVisibilityCondition } from './assignment';

export interface LMSExerciseQueryResult {
  id: string;
  title: string;
  updated_at: string;
  due_by: string;
  questions: {
    points: number;
  }[];
  submission: {
    status_id: number;
    updated_at: string;
    total: number;
    groupmember: {
      id: string;
      profile: {
        id: string;
      }[];
    }[];
  }[];
  lesson: {
    id: string;
    title: string;
    order: number;
    course: {
      id: string;
      title: string;
      group: {
        organisation: {
          id: string;
        }[];
      }[];
      groupmember: {
        id: string;
        profile: {
          id: string;
        }[];
      }[];
    };
  };
}

/**
 * Gets exercises with submissions for a student in an organization
 * Returns exercises from unlocked lessons in courses where the student is a member
 * @param profileId - The profile ID of the student
 * @param orgId - The organization ID
 * @returns Array of exercises with related data
 */
export async function getLMSExercises(profileId: string, orgId: string): Promise<LMSExerciseQueryResult[]> {
  try {
    // Get all courses in the organization where the user is a group member
    const coursesWithMembership = await db
      .select({
        courseId: schema.course.id,
        courseTitle: schema.course.title,
        groupId: schema.group.id,
        groupMemberId: schema.groupmember.id,
        roleId: schema.groupmember.roleId
      })
      .from(schema.course)
      .innerJoin(schema.group, eq(schema.course.groupId, schema.group.id))
      .innerJoin(schema.groupmember, eq(schema.group.id, schema.groupmember.groupId))
      .where(and(eq(schema.group.organizationId, orgId), eq(schema.groupmember.profileId, profileId)));

    if (coursesWithMembership.length === 0) {
      return [];
    }

    const visibleCourseExerciseConditions = coursesWithMembership.map((membership) =>
      and(
        or(eq(schema.exercise.courseId, membership.courseId), eq(schema.lesson.courseId, membership.courseId)),
        getExerciseVisibilityCondition(membership.groupMemberId, membership.roleId)
      )
    );

    const exercises = await db
      .select({
        id: schema.exercise.id,
        title: schema.exercise.title,
        updatedAt: schema.exercise.updatedAt,
        dueBy: schema.exercise.dueBy,
        lessonId: schema.exercise.lessonId,
        lessonTitle: schema.lesson.title,
        lessonOrder: schema.lesson.order,
        exerciseCourseId: sql<string>`COALESCE(${schema.exercise.courseId}, ${schema.lesson.courseId})`.as(
          'exercise_course_id'
        )
      })
      .from(schema.exercise)
      .leftJoin(schema.lesson, eq(schema.exercise.lessonId, schema.lesson.id))
      .where(or(...visibleCourseExerciseConditions));

    if (exercises.length === 0) {
      return [];
    }

    const exerciseIds = exercises.map((e) => e.id);

    // Get active questions for these exercises (archived ones leave the LMS maximum)
    const questions = await db
      .select({
        exerciseId: schema.question.exerciseId,
        points: schema.question.points
      })
      .from(schema.question)
      .where(and(inArray(schema.question.exerciseId, exerciseIds), isNull(schema.question.archivedAt)));

    // Get groupmember IDs for the user in these courses
    const groupMemberIds = [...new Set(coursesWithMembership.map((c) => c.groupMemberId))];

    // Get submissions for these exercises by this user
    const submissions = await db
      .select({
        id: schema.submission.id,
        exerciseId: schema.submission.exerciseId,
        statusId: schema.submission.statusId,
        score: sql<number>`COALESCE(${schema.submission.score}, ${schema.submission.total}::numeric, 0)::float`,
        updatedAt: schema.submission.updatedAt,
        submittedBy: schema.submission.submittedBy
      })
      .from(schema.submission)
      .where(
        and(inArray(schema.submission.exerciseId, exerciseIds), inArray(schema.submission.submittedBy, groupMemberIds))
      );

    // Build the result structure matching the original interface
    const result: LMSExerciseQueryResult[] = exercises.map((exercise) => {
      const courseData = coursesWithMembership.find((c) => c.courseId === exercise.exerciseCourseId);
      const exerciseQuestions = questions.filter((q) => q.exerciseId === exercise.id);
      const exerciseSubmissions = submissions.filter((s) => s.exerciseId === exercise.id);

      const groupMemberId = courseData?.groupMemberId;

      return {
        id: exercise.id,
        title: exercise.title,
        updated_at: exercise.updatedAt || '',
        due_by: exercise.dueBy || '',
        questions: exerciseQuestions.map((q) => ({ points: q.points || 0 })),
        submission:
          exerciseSubmissions.length > 0
            ? exerciseSubmissions.map((sub) => ({
                status_id: Number(sub.statusId) || 0,
                updated_at: sub.updatedAt || '',
                total: Number(sub.score) || 0,
                groupmember: groupMemberId
                  ? [
                      {
                        id: groupMemberId,
                        profile: [
                          {
                            id: profileId
                          }
                        ]
                      }
                    ]
                  : []
              }))
            : [],
        lesson: {
          id: exercise.lessonId || '',
          title: exercise.lessonTitle || '',
          order: Number(exercise.lessonOrder) || 0,
          course: {
            id: courseData?.courseId || '',
            title: courseData?.courseTitle || '',
            group: [
              {
                organisation: [
                  {
                    id: orgId
                  }
                ]
              }
            ],
            groupmember: groupMemberId
              ? [
                  {
                    id: groupMemberId,
                    profile: [
                      {
                        id: profileId
                      }
                    ]
                  }
                ]
              : []
          }
        }
      };
    });

    return result;
  } catch (error) {
    console.error('getLmsExercises error:', error);
    throw new Error(`Failed to get LMS exercises: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
