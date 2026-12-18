import { beforeEach, describe, expect, it, vi } from 'vitest';
import { get } from 'svelte/store';
import { ZExerciseUpdate } from '@cio/utils/validation/exercise';

import { exerciseApi } from '$features/course/api';
import { questionnaire, questionnaireMetaData, reset } from '$features/course/components/exercise/store';
import type { Exercise } from '$features/course/utils/types';
import {
  getLearnerSectionQuestionDisplayStorageKey,
  resolveLearnerSectionQuestionDisplay
} from './exercise-section-display-mode';
import {
  clearExercisePageState,
  exerciseRemoteUpdateNotice,
  getExerciseServerState,
  hydrateExercisePageData,
  reconcileExercisePageData,
  refreshExercisePageData
} from './exercise-page-utils';

vi.mock('$features/course/api', () => ({
  exerciseApi: { exercise: null, get: vi.fn() }
}));

describe('section display modes', () => {
  it('accepts every supported policy in the update contract', () => {
    for (const sectionDisplayMode of ['one_question', 'all_questions', 'learner_choice']) {
      expect(ZExerciseUpdate.safeParse({ sectionDisplayMode }).success).toBe(true);
    }
  });

  it('keeps legacy policies fixed and resolves learner_choice locally', () => {
    expect(resolveLearnerSectionQuestionDisplay('one_question', 'all_questions')).toBe('one_question');
    expect(resolveLearnerSectionQuestionDisplay('all_questions', 'one_question')).toBe('all_questions');
    expect(resolveLearnerSectionQuestionDisplay('learner_choice', 'all_questions')).toBe('all_questions');
    expect(getLearnerSectionQuestionDisplayStorageKey('exercise-123')).toBe(
      'exercise-section-question-display:exercise-123'
    );
  });
});

describe('hydrateExercisePageData canonical section recovery', () => {
  it('recovers an unsectioned canonical question into a visible dirty section', () => {
    const exercise = {
      id: 'exercise-a',
      title: 'Exercise',
      sections: [
        {
          id: '38b93783-427c-49e2-9c62-5c788fd28839',
          title: 'Section one',
          description: null,
          order: 0,
          colorTheme: 'blue',
          afterBehavior: { action: 'continue' },
          questions: []
        }
      ],
      questions: [],
      canonicalQuestions: [
        {
          id: 16,
          title: 'Recovered item',
          points: 1,
          order: 0,
          exerciseSectionId: null,
          gradingMode: 'manual',
          revisionId: 'revision-16',
          revision: 1,
          definition: { schemaVersion: 1, blocks: [] },
          authorDefinition: { schemaVersion: 1, blocks: [], feedback: [] }
        }
      ]
    } as unknown as Exercise;

    hydrateExercisePageData(exercise, 'exercise-a');

    const state = get(questionnaire);
    const recoveredQuestion = state.canonicalQuestions[0];
    const recoverySection = state.sections.find((section) => section.id === recoveredQuestion?.exerciseSectionId);
    expect(recoverySection).toMatchObject({ title: 'Untitled section', isDirty: true });
    expect(recoveredQuestion).toMatchObject({ isPlacementDirty: true });
  });
});

const COURSE_ID = 'course-1';
const EXERCISE_ID = '0b3f2a6e-1c4d-4e5f-8a9b-0c1d2e3f4a5b';

function toReactiveLike<T>(value: T): T {
  if (value === null || typeof value !== 'object') return value;

  const entries = Object.entries(value).map(([key, entryValue]) => [key, toReactiveLike(entryValue)]);
  const target = Array.isArray(value) ? entries.map(([, entryValue]) => entryValue) : Object.fromEntries(entries);

  return new Proxy(target, {}) as T;
}

function makeExercise(overrides: Partial<Exercise> = {}): Exercise {
  return {
    id: EXERCISE_ID,
    title: 'Saved title',
    description: 'Saved description',
    dueBy: null,
    sectionDisplayMode: 'one_question',
    allowMultipleAttempts: false,
    completionPolicy: 'submitted',
    passThreshold: 100,
    slug: '',
    sections: [],
    questions: [
      {
        id: 'question-1',
        title: 'Pick one',
        points: 1,
        order: 1,
        questionTypeId: 1,
        exerciseSectionId: null,
        settings: { required: true },
        options: [
          { id: 'option-1', label: 'A', value: 'a', isCorrect: true },
          { id: 'option-2', label: 'B', value: 'b', isCorrect: false }
        ]
      }
    ],
    ...overrides
  } as unknown as Exercise;
}

describe('exercise page data', () => {
  beforeEach(() => {
    clearExercisePageState(EXERCISE_ID);
    reset();
    exerciseApi.exercise = null;
    vi.mocked(exerciseApi.get).mockReset();
  });

  it('hydrates from a reactive exercise and stores a plain server snapshot', () => {
    expect(() => hydrateExercisePageData(toReactiveLike(makeExercise()), EXERCISE_ID)).not.toThrow();

    const serverState = getExerciseServerState(EXERCISE_ID);
    expect(serverState?.title).toBe('Saved title');
    expect(() => structuredClone(serverState)).not.toThrow();
  });

  it('applies an Assistant change built from a reactive exercise when there are no local edits', () => {
    hydrateExercisePageData(makeExercise(), EXERCISE_ID);

    const remoteExercise = toReactiveLike(makeExercise({ description: 'Assistant description' }));
    expect(() => reconcileExercisePageData(remoteExercise, EXERCISE_ID)).not.toThrow();

    expect(get(questionnaire).description).toBe('Assistant description');
    expect(get(exerciseRemoteUpdateNotice)).toBeNull();
    expect(getExerciseServerState(EXERCISE_ID)?.description).toBe('Assistant description');
    expect(() => structuredClone(getExerciseServerState(EXERCISE_ID))).not.toThrow();
  });

  it('keeps unsaved local edits when a reactive Assistant change touches another field', () => {
    hydrateExercisePageData(makeExercise(), EXERCISE_ID);
    questionnaire.update((state) => ({ ...state, title: 'Unsaved title', isTitleDirty: true }));

    const remoteExercise = toReactiveLike(makeExercise({ description: 'Assistant description' }));
    reconcileExercisePageData(remoteExercise, EXERCISE_ID);

    const state = get(questionnaire);
    expect(state.title).toBe('Unsaved title');
    expect(state.isTitleDirty).toBe(true);
    expect(state.description).toBe('Assistant description');

    const notice = get(exerciseRemoteUpdateNotice);
    expect(notice?.type).toBe('merged');
    expect(notice?.conflictCount).toBe(0);
    expect(() => structuredClone(notice)).not.toThrow();
  });

  it('resolves a refresh whose fetched exercise is reactive', async () => {
    hydrateExercisePageData(makeExercise(), EXERCISE_ID);
    vi.mocked(exerciseApi.get).mockImplementation(async () => {
      exerciseApi.exercise = toReactiveLike(makeExercise({ title: 'Assistant title' }));
    });

    await expect(refreshExercisePageData(COURSE_ID, EXERCISE_ID)).resolves.toMatchObject({ id: EXERCISE_ID });

    expect(exerciseApi.get).toHaveBeenCalledWith(COURSE_ID, EXERCISE_ID);
    expect(get(questionnaire).title).toBe('Assistant title');
    expect(get(questionnaireMetaData).exerciseId).toBe(EXERCISE_ID);
  });

  it('skips the merge when the editor has moved to another exercise', async () => {
    hydrateExercisePageData(makeExercise(), EXERCISE_ID);
    questionnaireMetaData.update((metadata) => ({ ...metadata, exerciseId: 'another-exercise' }));
    vi.mocked(exerciseApi.get).mockImplementation(async () => {
      exerciseApi.exercise = makeExercise({ title: 'Assistant title' });
    });

    await expect(refreshExercisePageData(COURSE_ID, EXERCISE_ID)).resolves.toBeNull();
    expect(get(questionnaire).title).toBe('Saved title');
  });
});
