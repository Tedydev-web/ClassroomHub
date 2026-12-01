<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import * as Sidebar from '@cio/ui/base/sidebar';
  import TriangleAlertIcon from '@lucide/svelte/icons/triangle-alert';
  import { fly } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { MOTION_DURATION, motionDuration } from '$lib/utils/motion';
  import { Empty } from '@cio/ui/custom/empty';
  import * as Block from '@cio/ui/custom/block';
  import { CourseSidebar } from '$features/course/components/sidebar';
  import { CourseHeader } from '$features/course/components';
  import type { Course } from '$features/course/types';
  import * as Dialog from '@cio/ui/base/dialog';
  import { Button } from '@cio/ui/base/button';
  import { Confetti } from '$features/ui';
  import { courseApi } from '$features/course/api';
  import { switchToOwnerOrg } from '$features/org/utils/owner-org';
  import ContentCreateModal from '$features/course/components/content/content-create-modal.svelte';
  import CourseCompletionModal from '$features/course/components/certificate/course-completion-modal.svelte';
  import { aiAssistantPanelDefinition, ContentAskAiBar, AI_ASSISTANT_PANEL_ID } from '$features/ai-assistant';
  import {
    getContentAskAiBarWidthClass,
    isCourseContentLockedForStudent
  } from '$features/ai-assistant/utils/content-ask-ai-bar';
  import { initialChatPrompt, openAiAssistant } from '$features/ai-assistant/utils/store';
  import { SPLIT_LAYOUT_BREAKPOINT } from '@cio/ui/custom/exercise-question';
  import { IsMobile } from '@cio/ui/hooks/is-mobile.svelte';
  import { sidePanel, SidePanelRail } from '$features/side-panel';
  import { IS_AI_ENABLED } from '$lib/utils/constants/ai';
  import { transcriptPanelDefinition } from '$features/course/components/lesson/video/transcript-panel-definition';
  import { get } from 'svelte/store';
  import { page } from '$app/state';
  import { profile } from '$lib/utils/store/user';
  import { currentOrg, isOrgAdmin, orgs } from '$lib/utils/store/org';
  import { isCourseLearnerView } from '$lib/utils/store/app';
  import { isMobileStore } from '@cio/ui/hooks/is-mobile.svelte';
  import { CourseMobileBottomNav } from '$features/course/components/mobile';
  import { getCourseProgress } from '$features/course/utils/content';
  import { isCourseMobileBottomNavVisible } from '$features/course/utils/mobile-bottom-nav';
  import { t } from '$lib/utils/functions/translations';
  import { ContentType } from '@cio/utils/constants/content';
  import type { CourseMember } from '$features/course/utils/types';
  import {
    COURSE_SIDEBAR_DEFAULT_WIDTH,
    COURSE_SIDEBAR_MAX_WIDTH,
    COURSE_SIDEBAR_MIN_WIDTH,
    COURSE_SIDEBAR_OPEN_STORAGE_KEY,
    COURSE_SIDEBAR_STORAGE_KEY
  } from '$features/course/components/sidebar/constants';

  if (IS_AI_ENABLED) {
    sidePanel.register(aiAssistantPanelDefinition);
  }

  sidePanel.register(transcriptPanelDefinition);

  interface Props {
    children?: import('svelte').Snippet;
    data: {
      course?: Course;
      courseId: string;
      exerciseId?: string;
    };
  }

  let { children, data }: Props = $props();
  const courseId = $derived(data.courseId);
  const loadedCourseId = $derived(courseApi.course?.id);
  const currentPath = $derived(page.url.pathname);
  let sidebarWidth = $state(COURSE_SIDEBAR_DEFAULT_WIDTH);
  let hasLoadedSidebarWidth = $state(false);
  let sidebarOpen = $state(true);
  let hasLoadedSidebarOpen = $state(false);
  let sidebarProviderElement = $state<HTMLDivElement | null>(null);

  $effect(() => {
    const profileId = $profile.id;
    if (!courseId || !profileId) return;
    if (loadedCourseId === courseId) return;

    if (data.course) {
      courseApi.setCourse(data.course, profileId);
      return;
    }

    // `ensureCourse` resolves to null when the fetch fails and leaves the store empty,
    // which is indistinguishable from "still loading" — so the shell has to record the
    // failure itself or it spins forever.
    courseLoadFailed = false;
    void courseApi.ensureCourse(courseId, profileId).then((course) => {
      courseLoadFailed = !course;
    });
  });

  let courseLoadFailed = $state(false);

  async function retryCourseLoad() {
    if (!courseId || !$profile.id) return;

    courseLoadFailed = false;
    const course = await courseApi.refreshCourse(courseId, $profile.id);
    courseLoadFailed = !course;
  }

  $effect(() => {
    if (!courseId || loadedCourseId !== courseId) return;

    switchToOwnerOrg(courseApi.course?.group?.organizationId, $currentOrg.id, $orgs);
  });

  const isCourseReady = $derived(loadedCourseId === courseId && !!courseApi.group.id);

  const user: CourseMember | undefined = $derived(
    courseApi.group.people.find((person) => person.profileId === $profile.id)
  );
  const canCheck = $derived(!!$profile.id && isCourseReady);

  const serverAuthorizedCourse = $derived(data.course?.id === courseId);

  const isPermitted = $derived.by(() => {
    if (!isCourseReady) return false;

    if (!canCheck) return true;

    if ($isOrgAdmin === null) return true;

    if ($isOrgAdmin || user) return true;

    return serverAuthorizedCourse;
  });

  const isExercisePage = $derived(!!data.exerciseId);

  const lessonId = $derived(page.params.lessonId as string | undefined);
  const exerciseId = $derived((page.params.exerciseId as string | undefined) ?? data.exerciseId);
  const isLessonOrExercisePage = $derived(Boolean(lessonId || exerciseId));
  const isLessonEditMode = $derived(page.url.searchParams.get('mode') === 'edit');

  const contentAskAiWidthClass = $derived(getContentAskAiBarWidthClass({ lessonId, isLessonEditMode }));

  const isContentLockedForStudent = $derived(
    isCourseContentLockedForStudent(
      courseApi.course,
      lessonId ?? exerciseId,
      lessonId ? ContentType.Lesson : exerciseId ? ContentType.Exercise : null
    )
  );

  /**
   * The bar is fixed to the bottom of the viewport, where a narrow screen already
   * spends its height on the question itself and on the pager controls it would
   * cover. The header's assistant button opens the same panel, so the shortcut is
   * dropped there rather than stacked on top of the exam.
   */
  const belowSplitLayout = new IsMobile(SPLIT_LAYOUT_BREAKPOINT);
  const isEditingLesson = $derived(currentPath.includes('/lessons/') && isLessonEditMode);

  const showContentAskAiBar = $derived(
    isCourseReady &&
      isLessonOrExercisePage &&
      IS_AI_ENABLED &&
      !belowSplitLayout.current &&
      !($isCourseLearnerView && isContentLockedForStudent) &&
      sidePanel.activePanelId !== AI_ASSISTANT_PANEL_ID &&
      !isEditingLesson
  );

  const courseProgress = $derived(getCourseProgress(courseApi.course));
  const showMobileBottomNav = $derived(
    isCourseMobileBottomNavVisible({
      isCourseLearnerView: $isCourseLearnerView,
      isMobile: isMobileStore.current,
      isLessonOrExercisePage,
      courseProgress
    })
  );

  const contentAskAiBarBottomClass = $derived(showMobileBottomNav ? 'bottom-24' : 'bottom-4');
  const contentAskAiBarExpandedBottomClass = $derived(showMobileBottomNav ? 'bottom-24' : 'bottom-0');

  function clampSidebarWidth(width: number) {
    return Math.min(COURSE_SIDEBAR_MAX_WIDTH, Math.max(COURSE_SIDEBAR_MIN_WIDTH, width));
  }

  function handleSidebarWidthChange(width: number) {
    sidebarWidth = clampSidebarWidth(width);
  }

  function handleSidebarWidthPreview(width: number) {
    const nextWidth = clampSidebarWidth(width);

    sidebarProviderElement?.style.setProperty('--sidebar-width', `${nextWidth}px`);
  }

  function handleSidePanelWidthPreview(width: number) {
    sidebarProviderElement?.style.setProperty('--side-panel-width', `${width}px`);
  }

  onMount(() => {
    try {
      const storedWidth = Number(localStorage.getItem(COURSE_SIDEBAR_STORAGE_KEY));

      if (Number.isFinite(storedWidth)) {
        sidebarWidth = clampSidebarWidth(storedWidth);
      }

      const storedOpen = localStorage.getItem(COURSE_SIDEBAR_OPEN_STORAGE_KEY);

      if (storedOpen !== null) {
        sidebarOpen = storedOpen !== 'false';
      }
    } catch {
      // localStorage unavailable
    }

    hasLoadedSidebarWidth = true;
    hasLoadedSidebarOpen = true;

    if (IS_AI_ENABLED && get(initialChatPrompt)) {
      openAiAssistant();
    }
  });

  $effect(() => {
    if (!hasLoadedSidebarWidth) {
      return;
    }

    try {
      localStorage.setItem(COURSE_SIDEBAR_STORAGE_KEY, String(Math.round(sidebarWidth)));
    } catch {
      // localStorage unavailable
    }
  });

  $effect(() => {
    if (!hasLoadedSidebarOpen) {
      return;
    }

    try {
      localStorage.setItem(COURSE_SIDEBAR_OPEN_STORAGE_KEY, String(sidebarOpen));
    } catch {
      // localStorage unavailable
    }
  });
</script>

<svelte:head>
  <title>{courseApi.course?.title || 'ClassroomHub Course'}</title>
</svelte:head>

{#if isCourseReady}
  <Dialog.Root open={!isPermitted}>
    <Dialog.Content class="ui:sm:max-w-sm">
      <Dialog.Header>
        <Dialog.Title>{$t('course.not_permitted.header')}</Dialog.Title>
      </Dialog.Header>
      <div>
        <p class="text-md text-center dark:text-white">
          {$t('course.not_permitted.body')}
        </p>

        <div class="mt-5 flex justify-center">
          <Button
            onclick={() => {
              goto('/org/*');
            }}
          >
            {$t('course.not_permitted.button')}
          </Button>
        </div>
      </div>
    </Dialog.Content>
  </Dialog.Root>
{/if}

<Sidebar.Provider
  bind:open={sidebarOpen}
  bind:ref={sidebarProviderElement}
  data-sveltekit-preload-data="off"
  style={`--sidebar-width: ${sidebarWidth}px; --side-panel-width: ${sidePanel.width}px;`}
>
  <CourseSidebar
    path={currentPath}
    id={courseId}
    {isCourseReady}
    {sidebarWidth}
    onSidebarWidthPreview={handleSidebarWidthPreview}
    onSidebarWidthChange={handleSidebarWidthChange}
  />

  <Sidebar.Inset class="min-w-0 flex-1 {showMobileBottomNav ? 'pb-24' : ''}">
    <CourseHeader />
    <ContentCreateModal />
    <CourseCompletionModal />

    {#if courseLoadFailed}
      <!-- Deliberately the fast token rather than base: the teacher is already waiting on a
           request that failed, and an error has no business sauntering in. -->
      <div
        class="mx-auto flex h-[calc(100vh-56px)] w-full items-center justify-center"
        in:fly={{ y: 4, duration: motionDuration(MOTION_DURATION.fast), easing: cubicOut }}
      >
        <Empty
          title={$t('course.shell.load_failed_title')}
          description={$t('course.shell.load_failed_description')}
          icon={TriangleAlertIcon}
          iconClass="h-8 w-8"
          variant="page"
        >
          {#snippet children()}
            <Button onclick={retryCourseLoad}>{$t('course.shell.retry')}</Button>
          {/snippet}
        </Empty>
      </div>
    {:else if !isCourseReady}
      <div class="mx-auto flex h-[calc(100vh-56px)] w-full items-center justify-center">
        <Block.Loader
          blockText={false}
          title={$t('common.loading_states.opening_course.title')}
          caption={$t('common.loading_states.opening_course.caption')}
        />
      </div>
    {:else}
      {#if isExercisePage}
        <Confetti />
      {/if}

      {@render children?.()}

      {#if showContentAskAiBar}
        <ContentAskAiBar
          class={contentAskAiWidthClass}
          bottomClass={contentAskAiBarBottomClass}
          expandedBottomClass={contentAskAiBarExpandedBottomClass}
        />
      {/if}

      {#if showMobileBottomNav}
        <CourseMobileBottomNav {courseId} path={currentPath} />
      {/if}
    {/if}
  </Sidebar.Inset>

  <SidePanelRail onWidthPreview={handleSidePanelWidthPreview} />
</Sidebar.Provider>
