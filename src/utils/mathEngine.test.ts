import test from 'node:test';
import assert from 'node:assert/strict';
import { MATH_STAGES } from '../data/mathRoadmap';
import { MATH_LESSONS } from '../data/mathLessons';
import { DIAGNOSTIC_QUESTIONS } from '../data/mathDiagnostic';
import {
  analyzeMatrix2x2,
  calculateMathStats,
  computeBayesPosterior,
  computeNumericalDerivativeAndRiemann,
  createInitialMathProgress,
  evaluateDiagnostic,
  evaluateLessonMastery,
  generateGitHubActionsWorkflow,
  generateGitHubPagesViteConfig,
  getDueSRSCards,
  scheduleSRSReview,
  validateAndMigrateMathProgress,
} from './mathEngine';

test('curriculum integrity: 11 stages and 21 comprehensive 10-part lessons exist', () => {
  assert.equal(MATH_STAGES.length, 11);
  assert.equal(MATH_LESSONS.length, 21);
  for (const lesson of MATH_LESSONS) {
    assert.ok(lesson.conceptualFoundation.intuition.length > 20);
    assert.ok(lesson.formalDefinition.notationTable.length >= 2);
    assert.ok(lesson.mathematicalDerivation.steps.length >= 3);
    assert.ok(lesson.proof.proofSteps.length >= 3);
    assert.ok(lesson.workedExamples.length >= 2);
    assert.ok(lesson.exercises.length >= 1);
    assert.ok(lesson.masteryQuiz.length >= 3);
  }
});

test('validateAndMigrateMathProgress filters invalid IDs and preserves valid fields', () => {
  const validIds = MATH_LESSONS.map((l) => l.id);
  const migrated = validateAndMigrateMathProgress(
    {
      activeLessonId: 'non-existent',
      completedLessonIds: ['lesson-1-1', 'bad-id', 'lesson-1-1'],
      bookmarkedLessonIds: ['lesson-3-1'],
      theme: 'dark',
      diagnosticCompleted: true,
    },
    validIds,
    'lesson-1-1',
  );

  assert.equal(migrated.activeLessonId, 'lesson-1-1');
  assert.deepEqual(migrated.completedLessonIds, ['lesson-1-1']);
  assert.deepEqual(migrated.bookmarkedLessonIds, ['lesson-3-1']);
  assert.equal(migrated.theme, 'dark');
  assert.equal(migrated.diagnosticCompleted, true);
});

test('evaluateLessonMastery enforces >= 80% threshold and identifies weak areas', () => {
  const lesson = MATH_LESSONS[0];
  const wrongAnswers: Record<string, number> = {};
  lesson.masteryQuiz.forEach((q, idx) => {
    wrongAnswers[q.id] = idx === 0 ? (q.correctIndex + 1) % q.options.length : q.correctIndex;
  });

  const failedEval = evaluateLessonMastery(lesson, wrongAnswers);
  assert.equal(failedEval.scorePercent, 67);
  assert.equal(failedEval.passed, false);
  assert.equal(failedEval.weakConceptTags.length, 1);

  const perfectAnswers: Record<string, number> = {};
  lesson.masteryQuiz.forEach((q) => {
    perfectAnswers[q.id] = q.correctIndex;
  });
  const passedEval = evaluateLessonMastery(lesson, perfectAnswers);
  assert.equal(passedEval.scorePercent, 100);
  assert.equal(passedEval.passed, true);
  assert.equal(passedEval.weakConceptTags.length, 0);
});

test('evaluateDiagnostic recommends earliest missed lesson or lesson-3-1 if 100%', () => {
  const allWrong: Record<string, number> = {};
  for (const q of DIAGNOSTIC_QUESTIONS) {
    allWrong[q.id] = (q.correctIndex + 1) % q.options.length;
  }
  const lowEval = evaluateDiagnostic(DIAGNOSTIC_QUESTIONS, allWrong);
  assert.equal(lowEval.recommendedStartLessonId, 'lesson-1-1');
  assert.equal(lowEval.weakDomains.length, DIAGNOSTIC_QUESTIONS.length);

  const allRight: Record<string, number> = {};
  for (const q of DIAGNOSTIC_QUESTIONS) {
    allRight[q.id] = q.correctIndex;
  }
  const highEval = evaluateDiagnostic(DIAGNOSTIC_QUESTIONS, allRight);
  assert.equal(highEval.scorePercent, 100);
  assert.equal(highEval.recommendedStartLessonId, 'lesson-3-1');
});

test('scheduleSRSReview increases intervals on good/easy and resets on hard', () => {
  const now = '2026-06-01T12:00:00.000Z';
  const card1 = scheduleSRSReview(undefined, 'lesson-1-1', 'good', now);
  assert.equal(card1.intervalDays, 1);
  assert.equal(card1.repetitions, 1);

  const card2 = scheduleSRSReview(card1, 'lesson-1-1', 'good', now);
  assert.equal(card2.intervalDays, 3);
  assert.equal(card2.repetitions, 2);

  const card3 = scheduleSRSReview(card2, 'lesson-1-1', 'easy', now);
  assert.ok(card3.intervalDays >= 8);
  assert.ok(card3.easeFactor > 2.5);

  const cardReset = scheduleSRSReview(card3, 'lesson-1-1', 'hard', now);
  assert.equal(cardReset.intervalDays, 1);
  assert.equal(cardReset.repetitions, 0);

  const dueNow = getDueSRSCards({ 'lesson-1-1': card1 }, '2026-06-03T12:00:00.000Z');
  assert.equal(dueNow.length, 1);
});

test('calculateMathStats computes completion, XP, and rank correctly', () => {
  const progress = createInitialMathProgress('lesson-1-1', 'light');
  progress.completedLessonIds = ['lesson-1-1', 'lesson-1-2', 'lesson-1-3'];
  progress.diagnosticCompleted = true;

  const stats = calculateMathStats(MATH_STAGES, MATH_LESSONS, progress);
  assert.equal(stats.completedLessons, 3);
  assert.equal(stats.totalLessons, 21);
  assert.equal(stats.completionPercent, 14);
  assert.equal(stats.xp, 3 * 140 + 60);
  assert.equal(stats.rankTitle, 'جوینده ساختار جبری');
});

test('pure math simulators compute accurate calculus, matrix, and Bayes results', () => {
  // Calculus: f(x) = 0.5x^2 -> f'(2) = 2, integral [0..2] = 4/3 ≈ 1.3333
  const calc = computeNumericalDerivativeAndRiemann('square', 2, 0.001, 0, 2, 40);
  assert.ok(Math.abs(calc.fValue - 2) < 1e-6);
  assert.ok(Math.abs(calc.exactDerivative - 2) < 1e-6);
  assert.ok(Math.abs(calc.secantSlope - 2) < 0.01);
  assert.ok(Math.abs(calc.exactIntegral - 4 / 3) < 1e-6);
  assert.ok(Math.abs(calc.riemannMid - 4 / 3) < 0.01);

  // Linear algebra: [[3, 0], [0, 2]] -> det = 6, trace = 5, eigenvalues = [3, 2]
  const mat = analyzeMatrix2x2(3, 0, 0, 2);
  assert.equal(mat.determinant, 6);
  assert.equal(mat.trace, 5);
  assert.equal(mat.isInvertible, true);
  assert.deepEqual(mat.eigenvaluesReal, [3, 2]);

  // Bayes: prior = 0.01, sensitivity = 0.95, fpr = 0.05 -> posterior ≈ 0.1610
  const bayes = computeBayesPosterior(0.01, 0.95, 0.05);
  assert.ok(Math.abs(bayes.posterior - 0.1610169) < 1e-4);
  assert.ok(bayes.liftFactor > 16);
});

test('GitHub Pages config generators embed repo name and branch', () => {
  const viteCfg = generateGitHubPagesViteConfig('my-math-course');
  assert.ok(viteCfg.includes('/my-math-course/'));
  const yml = generateGitHubActionsWorkflow('gh-main');
  assert.ok(yml.includes('branches: ["gh-main"]'));
});
