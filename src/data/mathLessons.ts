import { MathLesson } from '../types/course';
import { LESSON_INTERACTIVE_FORMULAS } from './lessonFormulas';
import { STAGE_1_LESSONS } from './lessonsStage1';
import { STAGE_2_TO_5_LESSONS } from './lessonsStage2to5';
import { STAGE_6_TO_11_LESSONS } from './lessonsStage6to11';

const RAW_LESSONS: MathLesson[] = [
  ...STAGE_1_LESSONS,
  ...STAGE_2_TO_5_LESSONS,
  ...STAGE_6_TO_11_LESSONS,
];

export const MATH_LESSONS: MathLesson[] = RAW_LESSONS.map((lesson) => ({
  ...lesson,
  interactiveFormulas: LESSON_INTERACTIVE_FORMULAS[lesson.id] ?? lesson.interactiveFormulas,
}));
