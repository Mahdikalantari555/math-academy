import { MathLesson } from '../types/course';
import { STAGE_1_LESSONS } from './lessonsStage1';
import { STAGE_2_TO_5_LESSONS } from './lessonsStage2to5';
import { STAGE_6_TO_11_LESSONS } from './lessonsStage6to11';

export const MATH_LESSONS: MathLesson[] = [
  ...STAGE_1_LESSONS,
  ...STAGE_2_TO_5_LESSONS,
  ...STAGE_6_TO_11_LESSONS,
];
