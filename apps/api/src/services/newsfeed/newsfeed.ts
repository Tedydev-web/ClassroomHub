import { AppError, ErrorCodes } from '@api/utils/errors';
import { sanitizeHtml } from '@cio/core/utils/sanitize-html';
import { OPERATOR_EMAIL, TENANT_ROOT_DOMAIN } from '@cio/utils/constants';
import type { TCourseNewsfeed, TNewCourseNewsfeed, TNewCourseNewsfeedComment } from '@cio/db/types';
import type { TNewsfeedCreate, TNewsfeedUpdate } from '@cio/utils/validation/newsfeed';
import {
  countNewsfeedCommentDescendants,
  createNewsfeed,
  createNewsfeedComment,
  deleteNewsfeed,
  deleteNewsfeedComment,
  getNewsfeedByCourseId,
  getNewsfeedByCourseIdPaginated,
  getNewsfeedById,
  getNewsfeedCommentAuthorAndCourse,
  getNewsfeedCommentById,
  getNewsfeedCommentDepth,
  getNewsfeedCommentThread,
  getNewsfeedForEmail,
  updateNewsfeed,
  updateNewsfeedComment
} from '@cio/db/queries/newsfeed';

import { env } from '@cio/core/config/env';
import { buildEmailFromName, buildEmailBranding } from '@cio/email';
import { enqueueTransactionalEmail } from '@api/services/jobs';
import { createNotification, createNotifications } from '@cio/db/queries/notifications';
import { emitCourseWebhookEvent } from '@cio/core/services/webhook/emit';
import type { TWebhookEventInput } from '@cio/utils/validation/webhook';
import { assertEnrolledStudentCourseAccess } from '@api/services/course/access';

/**
 * Bounds pathological chains. Far beyond any real conversation — nesting is not
 * otherwise limited, and the UI stops indenting long before this.
 */
const MAX_COMMENT_DEPTH = 50;

/**
 * Lists newsfeed items for a course
 * @param courseId Course ID
 * @returns Array of newsfeed items
 */
export async function listNewsfeed(courseId: string): Promise<TCourseNewsfeed[]> {
  try {
    return await getNewsfeedByCourseId(courseId);
  } catch (error) {
    throw new AppError(
      error instanceof Error ? error.message : 'Failed to list newsfeed',
      ErrorCodes.INTERNAL_ERROR,
      500
    );
  }
}

/**
 * Lists paginated newsfeed items for a course
 * @param courseId Course ID
 * @param options Pagination options (cursor, limit)
 * @returns Paginated newsfeed items with metadata and author profile
 */
export async function listNewsfeedPaginated(courseId: string, options: { cursor?: string; limit: number }) {
  try {
    return getNewsfeedByCourseIdPaginated(courseId, options);
  } catch (error) {
    throw new AppError(
      error instanceof Error ? error.message : 'Failed to list paginated newsfeed',
      ErrorCodes.INTERNAL_ERROR,
      500
    );
  }
}

/**
 * Gets a newsfeed item of a course
 * @param courseId Course ID
 * @param feedId Newsfeed ID
 * @returns Newsfeed item
 */
export async function getNewsfeedItem(courseId: string, feedId: string): Promise<TCourseNewsfeed> {
  try {
    const feed = await getNewsfeedById(courseId, feedId);
    if (!feed) {
      throw new AppError('Newsfeed item not found', ErrorCodes.INTERNAL_ERROR, 404);
    }

    return feed;
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    throw new AppError(
      error instanceof Error ? error.message : 'Failed to fetch newsfeed item',
      ErrorCodes.INTERNAL_ERROR,
      500
    );
  }
}

/**
 * Creates a new newsfeed item
 * @param courseId Course ID
 * @param authorId Group member ID (author)
 * @param data Newsfeed creation data
 * @returns Created newsfeed item
 */
export async function createNewsfeedService(
  courseId: string,
  authorId: string,
  data: TNewsfeedCreate
): Promise<TCourseNewsfeed> {
  try {
    const sanitizedContent = sanitizeHtml(data.content);

    const newsfeedData: TNewCourseNewsfeed = {
      courseId,
      authorId,
      content: sanitizedContent,
      isPinned: data.isPinned || false
    };

    const feed = await createNewsfeed(newsfeedData);

    // Send email notifications to course members (async, don't wait)
    sendNewsfeedPostEmail(feed.id, authorId).catch((error) => {
      console.error('Failed to send newsfeed post email:', error);
    });
    emitNewsfeedWebhook(feed.id, 'course.newsfeed.post.created', {
      authorId,
      feedId: feed.id
    }).catch((error) => {
      console.error('Failed to emit newsfeed post webhook:', error);
    });

    return feed;
  } catch (error) {
    throw new AppError(
      error instanceof Error ? error.message : 'Failed to create newsfeed',
      ErrorCodes.INTERNAL_ERROR,
      500
    );
  }
}

/**
 * Updates a newsfeed item of a course (content and isPinned only)
 * @param courseId Course ID
 * @param feedId Newsfeed ID
 * @param data Partial newsfeed update data
 * @returns Updated newsfeed item
 */
export async function updateNewsfeedService(
  courseId: string,
  feedId: string,
  data: TNewsfeedUpdate
): Promise<TCourseNewsfeed> {
  try {
    const updated = await updateNewsfeed(courseId, feedId, {
      ...data,
      content: data.content === undefined ? undefined : sanitizeHtml(data.content)
    });
    if (!updated) {
      // If no row was updated, it usually means the feed doesn't exist.
      throw new AppError('Newsfeed item not found', ErrorCodes.INTERNAL_ERROR, 404);
    }

    return updated;
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    throw new AppError(
      error instanceof Error ? error.message : 'Failed to update newsfeed',
      ErrorCodes.INTERNAL_ERROR,
      500
    );
  }
}

/**
 * Updates the reaction of a newsfeed item of a course
 * @param courseId Course ID
 * @param feedId Newsfeed ID
 * @param reaction Reaction data
 * @returns Updated newsfeed item
 */
export async function updateNewsfeedReactionService(
  courseId: string,
  feedId: string,
  reaction: TCourseNewsfeed['reaction']
): Promise<TCourseNewsfeed> {
  try {
    const updated = await updateNewsfeed(courseId, feedId, { reaction });
    if (!updated) {
      // If no row was updated, it usually means the feed doesn't exist.
      throw new AppError('Newsfeed item not found', ErrorCodes.INTERNAL_ERROR, 404);
    }

    return updated;
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    throw new AppError(
      error instanceof Error ? error.message : 'Failed to update newsfeed reaction',
      ErrorCodes.INTERNAL_ERROR,
      500
    );
  }
}

/**
 * Deletes a newsfeed item of a course
 * @param courseId Course ID
 * @param feedId Newsfeed ID
 * @returns Deleted newsfeed item
 */
export async function deleteNewsfeedService(courseId: string, feedId: string): Promise<TCourseNewsfeed> {
  try {
    const deleted = await deleteNewsfeed(courseId, feedId);
    if (!deleted) {
      // If no row was deleted, it usually means the feed doesn't exist.
      throw new AppError('Newsfeed item not found', ErrorCodes.INTERNAL_ERROR, 404);
    }

    return deleted;
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    throw new AppError(
      error instanceof Error ? error.message : 'Failed to delete newsfeed',
      ErrorCodes.INTERNAL_ERROR,
      500
    );
  }
}

/**
 * Gets a comment subtree for a newsfeed item of a course
 * @param courseId Course ID
 * @param feedId Newsfeed ID
 * @param options rootId, cursor, childCursor, rootLimit, childLimit, maxDepth
 * @returns The subtree with pagination metadata
 */
export async function getNewsfeedCommentThreadService(
  courseId: string,
  feedId: string,
  options: {
    rootId?: number;
    cursor?: string;
    childCursor?: string;
    rootLimit: number;
    childLimit: number;
    maxDepth: number;
  }
) {
  try {
    const feed = await getNewsfeedById(courseId, feedId);
    if (!feed) {
      throw new AppError('Newsfeed item not found', ErrorCodes.INTERNAL_ERROR, 404);
    }

    if (options.rootId !== undefined) {
      await getNewsfeedCommentForFeed(options.rootId, feedId);
    }

    return await getNewsfeedCommentThread(feedId, options);
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    throw new AppError(
      error instanceof Error ? error.message : 'Failed to get paginated newsfeed comments',
      ErrorCodes.INTERNAL_ERROR,
      500
    );
  }
}

/**
 * Creates a comment on a newsfeed item of a course
 * @param courseId Course ID
 * @param feedId Newsfeed ID
 * @param authorId Group member ID (author)
 * @param content Comment content
 * @param parentId Optional parent comment ID — the comment being replied to, at any depth
 * @returns Created comment
 */
export async function createNewsfeedCommentService(
  courseId: string,
  feedId: string,
  authorId: string,
  content: string,
  parentId?: number
) {
  try {
    const feed = await getNewsfeedById(courseId, feedId);
    if (!feed) {
      throw new AppError('Newsfeed item not found', ErrorCodes.INTERNAL_ERROR, 404);
    }

    // Validate parentId when provided
    if (parentId !== undefined) {
      await getNewsfeedCommentForFeed(parentId, feedId);

      // A new comment has no children, and updates only touch content, so an insert can
      // never create a cycle. This cap only bounds pathological chains.
      const parentDepth = await getNewsfeedCommentDepth(parentId);
      if (parentDepth + 1 > MAX_COMMENT_DEPTH) {
        throw new AppError('Reply is nested too deeply', ErrorCodes.VALIDATION_ERROR, 400);
      }
    }

    const sanitizedContent = sanitizeHtml(content);

    const commentData: TNewCourseNewsfeedComment = {
      courseNewsfeedId: feedId,
      authorId,
      content: sanitizedContent,
      parentId: parentId ?? null,
      replyToCommentId: null
    };

    const comment = await createNewsfeedComment(commentData);

    // Send email notification to feed author (async, don't wait)
    sendNewsfeedCommentEmail(feedId, sanitizedContent, authorId).catch((error) => {
      console.error('Failed to send newsfeed comment email:', error);
    });
    emitNewsfeedWebhook(feedId, 'course.newsfeed.comment.created', {
      authorId,
      commentId: comment.id,
      feedId
    }).catch((error) => {
      console.error('Failed to emit newsfeed comment webhook:', error);
    });

    return comment;
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    throw new AppError(
      error instanceof Error ? error.message : 'Failed to create newsfeed comment',
      ErrorCodes.INTERNAL_ERROR,
      500
    );
  }
}

async function getNewsfeedCommentForFeed(commentId: number, feedId: string) {
  const comment = await getNewsfeedCommentById(commentId);

  if (!comment || comment.courseNewsfeedId !== feedId) {
    throw new AppError('Comment not found', ErrorCodes.COMMENT_NOT_FOUND, 404);
  }

  return comment;
}

/**
 * Throws 404 to a STUDENT-role member of the comment's course while that course does not open to them.
 */
export async function assertStudentSeesNewsfeedCommentCourse(commentId: number, profileId: string): Promise<void> {
  const commentInfo = await getNewsfeedCommentAuthorAndCourse(commentId);
  if (!commentInfo?.courseId) return;

  await assertEnrolledStudentCourseAccess({ courseId: commentInfo.courseId, profileId });
}

/**
 * Updates a newsfeed comment
 * @param commentId Comment ID
 * @param content Updated comment content
 * @returns Updated comment
 */
export async function updateNewsfeedCommentService(commentId: number, content: string) {
  try {
    const updated = await updateNewsfeedComment(commentId, sanitizeHtml(content));
    if (!updated) {
      throw new AppError('Comment not found', ErrorCodes.NEWSFEED_COMMENT_UPDATE_FAILED, 404);
    }

    return updated;
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    throw new AppError(
      error instanceof Error ? error.message : 'Failed to update newsfeed comment',
      ErrorCodes.NEWSFEED_COMMENT_UPDATE_FAILED,
      500
    );
  }
}

/**
 * Deletes a newsfeed comment
 * @param commentId Comment ID
 * @returns Deleted comment
 */
export async function deleteNewsfeedCommentService(commentId: number) {
  try {
    // Must precede the delete — the cascade removes descendants before we could count them.
    const deletedDescendantCount = await countNewsfeedCommentDescendants(commentId);

    const deleted = await deleteNewsfeedComment(commentId);
    if (!deleted) {
      throw new AppError('Comment not found', ErrorCodes.COMMENT_NOT_FOUND, 404);
    }

    return { ...deleted, deletedDescendantCount };
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    throw new AppError(
      error instanceof Error ? error.message : 'Failed to delete newsfeed comment',
      ErrorCodes.INTERNAL_ERROR,
      500
    );
  }
}

/**
 * Sends email notification when a new feed is created
 * Sends to all course members except the author
 */
async function sendNewsfeedPostEmail(feedId: string, authorId: string) {
  try {
    const feedData = await getNewsfeedForEmail(feedId, authorId);
    if (!feedData || !feedData.courseId || !feedData.courseTitle || !feedData.organization?.siteName) {
      return;
    }

    if (feedData.courseMembers.length === 0) {
      return;
    }

    const orgName = feedData.organization?.name || 'ClassroomHub';
    const orgSiteName = feedData.organization?.siteName || 'app';
    const branding = buildEmailBranding({
      name: feedData.organization?.name,
      avatarUrl: feedData.organization?.avatarUrl,
      theme: feedData.organization?.theme
    });
    const postLink = `https://${orgSiteName}.${TENANT_ROOT_DOMAIN}/courses/${feedData.courseId}?feedId=${feedData.feedId}`;
    const inAppLink = `/courses/${feedData.courseId}?feedId=${feedData.feedId}`;
    const notifications = feedData.courseMembers
      .filter((member): member is typeof member & { profileId: string } => Boolean(member.profileId))
      .map((member) => ({
        profileId: member.profileId,
        organizationId: feedData.organization!.id,
        courseId: feedData.courseId!,
        type: 'NEWSFEED_POST' as const,
        title: `New post in ${feedData.courseTitle}`,
        body: feedData.author?.fullname
          ? `${feedData.author.fullname} posted an update.`
          : 'A teacher posted an update.',
        metadata: { feedId: feedData.feedId, link: inAppLink }
      }));

    await createNotifications(notifications);

    const recipients = feedData.courseMembers
      .map((member) => member.email)
      .filter((email): email is string => Boolean(email));

    if (recipients.length === 0) return;

    await enqueueTransactionalEmail('newsfeedPost', {
      to: recipients,
      fields: {
        courseTitle: feedData.courseTitle!,
        teacherName: feedData.author?.fullname || 'A teacher',
        content: feedData.content || '',
        postLink,
        orgName,
        branding
      },
      from: buildEmailFromName(`${orgName} - ClassroomHub`),
      replyTo: feedData.author?.email || OPERATOR_EMAIL,
      idempotencyKey: `newsfeed:post:${feedId}`,
      preference: { organizationId: feedData.organization.id }
    });
  } catch (error) {
    console.error('Error sending newsfeed post email:', error);
    // Don't throw - email failures shouldn't break the API
  }
}

/**
 * Sends email notification when a comment is added to a feed
 * Sends to the feed author (teacher), unless they are the one commenting
 */
async function sendNewsfeedCommentEmail(feedId: string, commentContent: string, commenterGroupMemberId: string) {
  try {
    const feedData = await getNewsfeedForEmail(feedId);
    if (!feedData || !feedData.courseId || !feedData.courseTitle || !feedData.organization?.siteName) {
      return;
    }

    if (!feedData.author?.email) {
      return;
    }

    if (feedData.author.groupMemberId === commenterGroupMemberId) {
      return;
    }

    const orgName = feedData.organization?.name || 'ClassroomHub';
    const orgSiteName = feedData.organization?.siteName || 'app';
    const branding = buildEmailBranding({
      name: feedData.organization?.name,
      avatarUrl: feedData.organization?.avatarUrl,
      theme: feedData.organization?.theme
    });
    const postLink = `https://${orgSiteName}.${TENANT_ROOT_DOMAIN}/courses/${feedData.courseId}?feedId=${feedData.feedId}`;
    const inAppLink = `/courses/${feedData.courseId}?feedId=${feedData.feedId}`;

    if (feedData.author.profileId) {
      await createNotification({
        profileId: feedData.author.profileId,
        organizationId: feedData.organization.id,
        courseId: feedData.courseId,
        type: 'NEWSFEED_COMMENT',
        title: `New comment in ${feedData.courseTitle}`,
        body: commentContent,
        metadata: { feedId: feedData.feedId, link: inAppLink }
      });
    }

    await enqueueTransactionalEmail('newsfeedComment', {
      to: feedData.author.email,
      fields: {
        courseTitle: feedData.courseTitle,
        comment: commentContent,
        postLink,
        orgName,
        branding
      },
      from: buildEmailFromName(`${orgName} - ClassroomHub`),
      replyTo: OPERATOR_EMAIL,
      preference: { organizationId: feedData.organization.id }
    });
  } catch (error) {
    console.error('Error sending newsfeed comment email:', error);
    // Don't throw - email failures shouldn't break the API
  }
}

async function emitNewsfeedWebhook<TEvent extends 'course.newsfeed.post.created' | 'course.newsfeed.comment.created'>(
  feedId: string,
  eventType: TEvent,
  data: Omit<TWebhookEventInput<TEvent>, 'courseId'>
) {
  const feedData = await getNewsfeedForEmail(feedId);
  if (!feedData?.organization || !feedData.courseId) {
    return;
  }

  await emitCourseWebhookEvent(feedData.courseId, eventType, data);
}
