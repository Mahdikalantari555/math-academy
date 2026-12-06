import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { MATH_STAGES } from '../data/mathRoadmap';
import { MATH_LESSONS } from '../data/mathLessons';
import { DIAGNOSTIC_QUESTIONS } from '../data/mathDiagnostic';
import {
  analyzeMatrix2x2,
  calculateMathStats,
  computeBayesPosterior,
  computeNumericalDerivativeAndRiemann,
  createInitialMathProgress,
  createShuffledProofIndices,
  evaluateDiagnostic,
  evaluateLessonMastery,
  evaluateProofConstruction,
  getBeginnerStepRole,
  getDueSRSCards,
  scheduleSRSReview,
  simulateDampedOscillator,
  stripLeadingProofNumber,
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

test('validateAndMigrateMathProgress filters invalid IDs and preserves completedProofIds', () => {
  const validIds = MATH_LESSONS.map((l) => l.id);
  const migrated = validateAndMigrateMathProgress(
    {
      activeLessonId: 'non-existent',
      completedLessonIds: ['lesson-1-1', 'bad-id', 'lesson-1-1'],
      completedProofIds: ['lesson-1-1', 'bad-proof-id'],
      bookmarkedLessonIds: ['lesson-3-1'],
      theme: 'dark',
      diagnosticCompleted: true,
    },
    validIds,
    'lesson-1-1',
  );

  assert.equal(migrated.activeLessonId, 'lesson-1-1');
  assert.deepEqual(migrated.completedLessonIds, ['lesson-1-1']);
  assert.deepEqual(migrated.completedProofIds, ['lesson-1-1']);
  assert.deepEqual(migrated.bookmarkedLessonIds, ['lesson-3-1']);
  assert.equal(migrated.theme, 'dark');
  assert.equal(migrated.diagnosticCompleted, true);
});

test('interactive proof builder shuffles deterministically and pinpoints first logical mismatch', () => {
  const shuffled = createShuffledProofIndices(5, 'lesson-1-1');
  assert.equal(shuffled.length, 5);
  assert.deepEqual([...shuffled].sort((a, b) => a - b), [0, 1, 2, 3, 4]);
  assert.notDeepEqual(shuffled, [0, 1, 2, 3, 4]);

  const partial = evaluateProofConstruction(5, [0, 1, 3, 2, 4]);
  assert.equal(partial.isComplete, true);
  assert.equal(partial.isCorrect, false);
  assert.equal(partial.matchedPrefixCount, 2);
  assert.equal(partial.firstWrongPosition, 2);

  const solved = evaluateProofConstruction(5, [0, 1, 2, 3, 4]);
  assert.equal(solved.isComplete, true);
  assert.equal(solved.isCorrect, true);
  assert.equal(solved.matchedPrefixCount, 5);
  assert.equal(solved.firstWrongPosition, null);

  assert.equal(stripLeadingProofNumber('۱. فرض کنیم x عدد زوج است. ∎'), 'فرض کنیم x عدد زوج است.');
  assert.ok(getBeginnerStepRole(0, 4).roleLabel.includes('آغازین'));
  assert.ok(getBeginnerStepRole(3, 4).roleLabel.includes('پایانی'));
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

test('calculateMathStats computes completion, XP including proofs, and rank correctly', () => {
  const progress = createInitialMathProgress('lesson-1-1', 'light');
  progress.completedLessonIds = ['lesson-1-1', 'lesson-1-2', 'lesson-1-3'];
  progress.completedProofIds = ['lesson-1-1'];
  progress.diagnosticCompleted = true;

  const stats = calculateMathStats(MATH_STAGES, MATH_LESSONS, progress);
  assert.equal(stats.completedLessons, 3);
  assert.equal(stats.totalLessons, 21);
  assert.equal(stats.completionPercent, 14);
  assert.equal(stats.xp, 3 * 140 + 45 + 60);
  assert.equal(stats.rankTitle, 'جوینده ساختار جبری و اثبات');
});

test('pure math & physics simulators compute accurate calculus, matrix, Bayes, and oscillator dynamics', () => {
  const calc = computeNumericalDerivativeAndRiemann('square', 2, 0.001, 0, 2, 40);
  assert.ok(Math.abs(calc.fValue - 2) < 1e-6);
  assert.ok(Math.abs(calc.exactDerivative - 2) < 1e-6);
  assert.ok(Math.abs(calc.secantSlope - 2) < 0.01);
  assert.ok(Math.abs(calc.exactIntegral - 4 / 3) < 1e-6);

  const mat = analyzeMatrix2x2(3, 0, 0, 2);
  assert.equal(mat.determinant, 6);
  assert.equal(mat.trace, 5);
  assert.equal(mat.isInvertible, true);
  assert.deepEqual(mat.eigenvaluesReal, [3, 2]);

  const bayes = computeBayesPosterior(0.01, 0.95, 0.05);
  assert.ok(Math.abs(bayes.posterior - 0.1610169) < 1e-4);

  // Physics harmonic oscillator: m=1, b=0, k=4 -> omega0 = 2, zeta = 0, underdamped, x(0) = 1
  const oscUnder = simulateDampedOscillator(1, 0, 4, 1, 0, 10);
  assert.equal(oscUnder.regime, 'underdamped');
  assert.equal(oscUnder.omega0, 2);
  assert.equal(oscUnder.zeta, 0);
  assert.ok(Math.abs(oscUnder.timeSeries[0].x - 1) < 1e-9);

  // Critical damping: m=1, k=4, b=4 -> zeta = 1
  const oscCrit = simulateDampedOscillator(1, 4, 4, 1, 0, 10);
  assert.equal(oscCrit.regime, 'critical');

  // Overdamped: m=1, k=4, b=8 -> zeta = 2
  const oscOver = simulateDampedOscillator(1, 8, 4, 1, 0, 10);
  assert.equal(oscOver.regime, 'overdamped');
  assert.ok(oscOver.timeSeries[oscOver.timeSeries.length - 1].x < 0.05);
});

test('offline Android APK, Capacitor config, local fonts, and GitHub Actions workflow are properly configured', () => {
  const rootDir = process.cwd();

  const capacitorConfig = JSON.parse(
    fs.readFileSync(path.join(rootDir, 'capacitor.config.json'), 'utf8'),
  ) as {
    appId?: string;
    appName?: string;
    webDir?: string;
    server?: { androidScheme?: string };
  };
  assert.equal(capacitorConfig.appId, 'com.physicsmath.academy');
  assert.equal(capacitorConfig.webDir, 'dist');
  assert.equal(capacitorConfig.server?.androidScheme, 'https');

  const viteConfig = fs.readFileSync(path.join(rootDir, 'vite.config.ts'), 'utf8');
  assert.ok(viteConfig.includes("base: './'"));

  const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  assert.equal(indexHtml.includes('fonts.googleapis.com'), false);
  assert.equal(indexHtml.includes('fonts.gstatic.com'), false);

  const workflowPath = path.join(rootDir, '.github', 'workflows', 'build-apk.yml');
  assert.ok(fs.existsSync(workflowPath));
  const workflow = fs.readFileSync(workflowPath, 'utf8');
  assert.ok(workflow.includes("java-version: '21'"));
  assert.equal(workflow.includes('android-actions/setup-android'), false);
  assert.ok(workflow.includes('platforms;android-35'));
  assert.ok(workflow.includes('build-tools;35.0.0'));
  assert.ok(workflow.includes('npx cap sync android'));
  assert.ok(workflow.includes('./gradlew assembleDebug --no-daemon'));
  assert.ok(workflow.includes('actions/upload-artifact@v4'));
  assert.ok(workflow.includes('physics-math-academy-offline.apk'));
  assert.equal(workflow.includes("cache: 'npm'"), false);

  assert.ok(fs.existsSync(path.join(rootDir, 'android', 'app', 'build.gradle')));
  assert.ok(fs.existsSync(path.join(rootDir, 'android', 'gradlew')));
  const stringsXml = fs.readFileSync(
    path.join(rootDir, 'android', 'app', 'src', 'main', 'res', 'values', 'strings.xml'),
    'utf8',
  );
  assert.ok(stringsXml.includes('آکادمی ریاضیات فیزیک'));

  const syncedHtmlPath = path.join(rootDir, 'android', 'app', 'src', 'main', 'assets', 'public', 'index.html');
  assert.ok(fs.existsSync(syncedHtmlPath));
  const syncedHtml = fs.readFileSync(syncedHtmlPath, 'utf8');
  assert.equal(syncedHtml.includes('fonts.googleapis.com'), false);
});

