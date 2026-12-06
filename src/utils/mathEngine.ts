import {
  DiagnosticQuestion,
  MathCourseStats,
  MathLesson,
  MathProgressState,
  MathStage,
  SRSCardState,
  ThemeMode,
} from '../types/course';

export const MATH_STORAGE_KEY = 'master_math_curriculum_v1';
export const MASTERY_THRESHOLD_PERCENT = 80;

export type SRSQuality = 'hard' | 'good' | 'easy';
export type CalculusFunctionId = 'square' | 'sin' | 'exp' | 'cubic';

export function createInitialMathProgress(
  defaultLessonId = 'lesson-1-1',
  theme: ThemeMode = 'light',
): MathProgressState {
  return {
    schemaVersion: 1,
    activeLessonId: defaultLessonId,
    completedLessonIds: [],
    bookmarkedLessonIds: [],
    completedExerciseIds: {},
    quizAnswers: {},
    diagnosticAnswers: {},
    diagnosticCompleted: false,
    lessonNotes: {},
    srsCards: {},
    dailyLogs: [],
    theme,
    lastUpdatedAt: new Date().toISOString(),
  };
}

export function validateAndMigrateMathProgress(
  raw: unknown,
  validLessonIds: string[],
  defaultLessonId = 'lesson-1-1',
): MathProgressState {
  const fallback = createInitialMathProgress(defaultLessonId);
  if (!raw || typeof raw !== 'object') {
    return fallback;
  }

  const candidate = raw as Partial<MathProgressState>;
  const validSet = new Set(validLessonIds);

  const activeLessonId =
    typeof candidate.activeLessonId === 'string' && validSet.has(candidate.activeLessonId)
      ? candidate.activeLessonId
      : defaultLessonId;

  const completedLessonIds = Array.isArray(candidate.completedLessonIds)
    ? Array.from(
        new Set(
          candidate.completedLessonIds.filter(
            (id): id is string => typeof id === 'string' && validSet.has(id),
          ),
        ),
      )
    : [];

  const bookmarkedLessonIds = Array.isArray(candidate.bookmarkedLessonIds)
    ? Array.from(
        new Set(
          candidate.bookmarkedLessonIds.filter(
            (id): id is string => typeof id === 'string' && validSet.has(id),
          ),
        ),
      )
    : [];

  const completedExerciseIds: Record<string, string[]> = {};
  if (candidate.completedExerciseIds && typeof candidate.completedExerciseIds === 'object') {
    for (const [lessonId, list] of Object.entries(candidate.completedExerciseIds)) {
      if (validSet.has(lessonId) && Array.isArray(list)) {
        completedExerciseIds[lessonId] = list.filter((x): x is string => typeof x === 'string');
      }
    }
  }

  const quizAnswers: Record<string, number> = {};
  if (candidate.quizAnswers && typeof candidate.quizAnswers === 'object') {
    for (const [qId, ans] of Object.entries(candidate.quizAnswers)) {
      if (typeof ans === 'number' && Number.isInteger(ans) && ans >= 0) {
        quizAnswers[qId] = ans;
      }
    }
  }

  const diagnosticAnswers: Record<string, number> = {};
  if (candidate.diagnosticAnswers && typeof candidate.diagnosticAnswers === 'object') {
    for (const [qId, ans] of Object.entries(candidate.diagnosticAnswers)) {
      if (typeof ans === 'number' && Number.isInteger(ans) && ans >= 0) {
        diagnosticAnswers[qId] = ans;
      }
    }
  }

  const lessonNotes: Record<string, string> = {};
  if (candidate.lessonNotes && typeof candidate.lessonNotes === 'object') {
    for (const [lessonId, note] of Object.entries(candidate.lessonNotes)) {
      if (validSet.has(lessonId) && typeof note === 'string') {
        lessonNotes[lessonId] = note;
      }
    }
  }

  const srsCards: Record<string, SRSCardState> = {};
  if (candidate.srsCards && typeof candidate.srsCards === 'object') {
    for (const [lessonId, card] of Object.entries(candidate.srsCards)) {
      if (
        validSet.has(lessonId) &&
        card &&
        typeof card === 'object' &&
        typeof card.nextReviewIso === 'string' &&
        typeof card.intervalDays === 'number'
      ) {
        srsCards[lessonId] = {
          lessonId,
          intervalDays: Math.max(1, card.intervalDays),
          easeFactor: typeof card.easeFactor === 'number' ? card.easeFactor : 2.5,
          repetitions: typeof card.repetitions === 'number' ? card.repetitions : 0,
          nextReviewIso: card.nextReviewIso,
          lastReviewedIso:
            typeof card.lastReviewedIso === 'string' ? card.lastReviewedIso : card.nextReviewIso,
        };
      }
    }
  }

  const dailyLogs = Array.isArray(candidate.dailyLogs)
    ? candidate.dailyLogs.filter(
        (entry) =>
          entry &&
          typeof entry === 'object' &&
          typeof entry.lessonId === 'string' &&
          validSet.has(entry.lessonId) &&
          typeof entry.dateIso === 'string',
      )
    : [];

  return {
    schemaVersion: 1,
    activeLessonId,
    completedLessonIds,
    bookmarkedLessonIds,
    completedExerciseIds,
    quizAnswers,
    diagnosticAnswers,
    diagnosticCompleted: Boolean(candidate.diagnosticCompleted),
    lessonNotes,
    srsCards,
    dailyLogs,
    theme: candidate.theme === 'dark' ? 'dark' : 'light',
    lastUpdatedAt:
      typeof candidate.lastUpdatedAt === 'string'
        ? candidate.lastUpdatedAt
        : fallback.lastUpdatedAt,
  };
}

export interface LessonMasteryEvaluation {
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  scorePercent: number;
  passed: boolean;
  weakConceptTags: string[];
  prerequisiteHints: string[];
}

export function evaluateLessonMastery(
  lesson: MathLesson,
  quizAnswers: Record<string, number>,
): LessonMasteryEvaluation {
  const totalQuestions = lesson.masteryQuiz.length;
  let answeredCount = 0;
  let correctCount = 0;
  const weakConceptTags: string[] = [];
  const prerequisiteHints: string[] = [];

  for (const q of lesson.masteryQuiz) {
    const chosen = quizAnswers[q.id];
    if (typeof chosen === 'number') {
      answeredCount += 1;
      if (chosen === q.correctIndex) {
        correctCount += 1;
      } else {
        weakConceptTags.push(q.conceptTag);
        prerequisiteHints.push(q.prerequisiteHint);
      }
    }
  }

  const scorePercent =
    totalQuestions === 0 ? 100 : Math.round((correctCount / totalQuestions) * 100);
  const passed =
    answeredCount === totalQuestions && scorePercent >= MASTERY_THRESHOLD_PERCENT;

  return {
    totalQuestions,
    answeredCount,
    correctCount,
    scorePercent,
    passed,
    weakConceptTags: Array.from(new Set(weakConceptTags)),
    prerequisiteHints: Array.from(new Set(prerequisiteHints)),
  };
}

export interface DiagnosticEvaluation {
  total: number;
  answeredCount: number;
  correctCount: number;
  scorePercent: number;
  weakDomains: string[];
  recommendedStartLessonId: string;
}

export function evaluateDiagnostic(
  questions: DiagnosticQuestion[],
  answers: Record<string, number>,
): DiagnosticEvaluation {
  const total = questions.length;
  let answeredCount = 0;
  let correctCount = 0;
  const weakDomains: string[] = [];
  let earliestMissedLessonId: string | null = null;

  for (const q of questions) {
    const chosen = answers[q.id];
    if (typeof chosen === 'number') {
      answeredCount += 1;
      if (chosen === q.correctIndex) {
        correctCount += 1;
      } else {
        weakDomains.push(q.domain);
        if (!earliestMissedLessonId) {
          earliestMissedLessonId = q.recommendedLessonId;
        }
      }
    }
  }

  const scorePercent = total === 0 ? 0 : Math.round((correctCount / total) * 100);
  // If user answered all correctly, guide them directly to Stage 2 / 3 entry; otherwise start from their earliest gap
  const recommendedStartLessonId =
    earliestMissedLessonId ?? (answeredCount === total && scorePercent === 100 ? 'lesson-3-1' : 'lesson-1-1');

  return {
    total,
    answeredCount,
    correctCount,
    scorePercent,
    weakDomains,
    recommendedStartLessonId,
  };
}

export function scheduleSRSReview(
  existingCard: SRSCardState | undefined,
  lessonId: string,
  quality: SRSQuality,
  nowIso: string = new Date().toISOString(),
): SRSCardState {
  const currentEase = existingCard?.easeFactor ?? 2.5;
  const currentInterval = existingCard?.intervalDays ?? 1;
  const currentReps = existingCard?.repetitions ?? 0;

  let nextReps = currentReps;
  let nextInterval = 1;
  let nextEase = currentEase;

  if (quality === 'hard') {
    nextReps = 0;
    nextInterval = 1;
    nextEase = Math.max(1.3, Number((currentEase - 0.2).toFixed(2)));
  } else if (quality === 'good') {
    nextReps = currentReps + 1;
    if (nextReps === 1) {
      nextInterval = 1;
    } else if (nextReps === 2) {
      nextInterval = 3;
    } else {
      nextInterval = Math.max(4, Math.round(currentInterval * currentEase));
    }
  } else {
    // easy
    nextReps = currentReps + 1;
    nextEase = Math.min(2.8, Number((currentEase + 0.15).toFixed(2)));
    if (nextReps === 1) {
      nextInterval = 3;
    } else if (nextReps === 2) {
      nextInterval = 7;
    } else {
      nextInterval = Math.max(8, Math.round(currentInterval * nextEase));
    }
  }

  const nowMs = Date.parse(nowIso) || Date.now();
  const nextReviewIso = new Date(nowMs + nextInterval * 24 * 60 * 60 * 1000).toISOString();

  return {
    lessonId,
    intervalDays: nextInterval,
    easeFactor: nextEase,
    repetitions: nextReps,
    lastReviewedIso: nowIso,
    nextReviewIso,
  };
}

export function getDueSRSCards(
  srsCards: Record<string, SRSCardState>,
  nowIso: string = new Date().toISOString(),
): SRSCardState[] {
  const nowMs = Date.parse(nowIso) || Date.now();
  return Object.values(srsCards)
    .filter((card) => {
      const dueMs = Date.parse(card.nextReviewIso);
      return Number.isNaN(dueMs) || dueMs <= nowMs;
    })
    .sort((a, b) => Date.parse(a.nextReviewIso) - Date.parse(b.nextReviewIso));
}

export function getStageProgressSummary(
  stage: MathStage,
  lessons: MathLesson[],
  completedLessonIds: string[],
): { total: number; completed: number; percent: number } {
  const stageLessons = lessons.filter((l) => l.stageId === stage.id);
  const completedSet = new Set(completedLessonIds);
  const completed = stageLessons.filter((l) => completedSet.has(l.id)).length;
  const total = stageLessons.length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { total, completed, percent };
}

export function calculateMathStats(
  _stages: MathStage[],
  lessons: MathLesson[],
  progress: MathProgressState,
  nowIso: string = new Date().toISOString(),
): MathCourseStats {
  const totalLessons = lessons.length;
  const completedSet = new Set(progress.completedLessonIds);
  const completedLessons = lessons.filter((l) => completedSet.has(l.id)).length;

  let masteredLessons = 0;
  let answeredMasteryQuestions = 0;
  let correctMasteryQuestions = 0;

  for (const lesson of lessons) {
    const evalRes = evaluateLessonMastery(lesson, progress.quizAnswers);
    answeredMasteryQuestions += evalRes.answeredCount;
    correctMasteryQuestions += evalRes.correctCount;
    if (evalRes.passed || completedSet.has(lesson.id)) {
      masteredLessons += 1;
    }
  }

  const totalMinutes = lessons.reduce((acc, l) => acc + l.durationMinutes, 0);
  const completedMinutes = lessons
    .filter((l) => completedSet.has(l.id))
    .reduce((acc, l) => acc + l.durationMinutes, 0);

  const completionPercent =
    totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100);
  const masteryAccuracyPercent =
    answeredMasteryQuestions === 0
      ? 0
      : Math.round((correctMasteryQuestions / answeredMasteryQuestions) * 100);

  const dueSrsCount = getDueSRSCards(progress.srsCards, nowIso).length;

  const srsRepTotal = Object.values(progress.srsCards).reduce(
    (sum, c) => sum + c.repetitions,
    0,
  );
  const xp =
    completedLessons * 140 +
    correctMasteryQuestions * 30 +
    srsRepTotal * 25 +
    (progress.diagnosticCompleted ? 60 : 0);

  let rankTitle = 'نوآموز اصول حساب';
  if (xp >= 2200) {
    rankTitle = 'پژوهشگر ارشد ریاضیات';
  } else if (xp >= 1400) {
    rankTitle = 'استاد آنالیز و استدلال';
  } else if (xp >= 800) {
    rankTitle = 'تحلیل‌گر حساب و جبر خطی';
  } else if (xp >= 320) {
    rankTitle = 'جوینده ساختار جبری';
  }

  return {
    totalLessons,
    masteredLessons,
    completedLessons,
    completionPercent,
    totalMinutes,
    completedMinutes,
    answeredMasteryQuestions,
    correctMasteryQuestions,
    masteryAccuracyPercent,
    dueSrsCount,
    xp,
    rankTitle,
  };
}

// ============================================================
// Pure Mathematical Simulators for Interactive Math Lab
// ============================================================

export interface CalculusSimResult {
  fValue: number;
  exactDerivative: number;
  secantSlope: number;
  derivativeError: number;
  riemannLeft: number;
  riemannMid: number;
  exactIntegral: number;
  curvePoints: { x: number; y: number }[];
  rectangles: { x: number; width: number; height: number }[];
}

export function evalCalculusFunction(fnId: CalculusFunctionId, x: number): number {
  switch (fnId) {
    case 'square':
      return 0.5 * x * x;
    case 'sin':
      return Math.sin(x) + 1.5;
    case 'exp':
      return Math.exp(0.5 * x);
    case 'cubic':
      return 0.25 * x * x * x - 0.75 * x + 1.5;
  }
}

export function evalCalculusDerivative(fnId: CalculusFunctionId, x: number): number {
  switch (fnId) {
    case 'square':
      return x;
    case 'sin':
      return Math.cos(x);
    case 'exp':
      return 0.5 * Math.exp(0.5 * x);
    case 'cubic':
      return 0.75 * x * x - 0.75;
  }
}

export function evalCalculusAntiderivative(fnId: CalculusFunctionId, x: number): number {
  switch (fnId) {
    case 'square':
      return (x * x * x) / 6;
    case 'sin':
      return -Math.cos(x) + 1.5 * x;
    case 'exp':
      return 2 * Math.exp(0.5 * x);
    case 'cubic':
      return 0.0625 * Math.pow(x, 4) - 0.375 * x * x + 1.5 * x;
  }
}

export function computeNumericalDerivativeAndRiemann(
  fnId: CalculusFunctionId,
  x0: number,
  h: number,
  a: number,
  b: number,
  nRectangles: number,
): CalculusSimResult {
  const safeH = Math.abs(h) < 1e-4 ? 1e-4 : h;
  const safeN = Math.max(1, Math.min(60, Math.round(nRectangles)));
  const low = Math.min(a, b);
  const high = Math.max(a, b);

  const fValue = evalCalculusFunction(fnId, x0);
  const fNext = evalCalculusFunction(fnId, x0 + safeH);
  const secantSlope = (fNext - fValue) / safeH;
  const exactDerivative = evalCalculusDerivative(fnId, x0);
  const derivativeError = Math.abs(secantSlope - exactDerivative);

  const dx = (high - low) / safeN;
  let riemannLeft = 0;
  let riemannMid = 0;
  const rectangles: { x: number; width: number; height: number }[] = [];

  for (let i = 0; i < safeN; i++) {
    const xLeft = low + i * dx;
    const xMid = xLeft + dx / 2;
    const hLeft = evalCalculusFunction(fnId, xLeft);
    const hMid = evalCalculusFunction(fnId, xMid);
    riemannLeft += hLeft * dx;
    riemannMid += hMid * dx;
    rectangles.push({ x: xLeft, width: dx, height: hMid });
  }

  const exactIntegral =
    evalCalculusAntiderivative(fnId, high) - evalCalculusAntiderivative(fnId, low);

  const curvePoints: { x: number; y: number }[] = [];
  const plotMin = -2.5;
  const plotMax = 3.5;
  const steps = 80;
  for (let i = 0; i <= steps; i++) {
    const x = plotMin + (i / steps) * (plotMax - plotMin);
    curvePoints.push({ x, y: evalCalculusFunction(fnId, x) });
  }

  return {
    fValue,
    exactDerivative,
    secantSlope,
    derivativeError,
    riemannLeft,
    riemannMid,
    exactIntegral,
    curvePoints,
    rectangles,
  };
}

export interface Matrix2x2Analysis {
  determinant: number;
  trace: number;
  discriminant: number;
  eigenvaluesReal: [number, number] | null;
  isInvertible: boolean;
  transformedBasisI: [number, number];
  transformedBasisJ: [number, number];
  unitCirclePoints: { x: number; y: number; tx: number; ty: number }[];
}

export function analyzeMatrix2x2(
  a: number,
  b: number,
  c: number,
  d: number,
): Matrix2x2Analysis {
  const determinant = a * d - b * c;
  const trace = a + d;
  const discriminant = trace * trace - 4 * determinant;

  let eigenvaluesReal: [number, number] | null = null;
  if (discriminant >= 0) {
    const sqrtD = Math.sqrt(discriminant);
    eigenvaluesReal = [(trace + sqrtD) / 2, (trace - sqrtD) / 2];
  }

  const unitCirclePoints: { x: number; y: number; tx: number; ty: number }[] = [];
  const samples = 48;
  for (let i = 0; i <= samples; i++) {
    const theta = (i / samples) * Math.PI * 2;
    const x = Math.cos(theta);
    const y = Math.sin(theta);
    unitCirclePoints.push({
      x,
      y,
      tx: a * x + b * y,
      ty: c * x + d * y,
    });
  }

  return {
    determinant,
    trace,
    discriminant,
    eigenvaluesReal,
    isInvertible: Math.abs(determinant) > 1e-9,
    transformedBasisI: [a, c],
    transformedBasisJ: [b, d],
    unitCirclePoints,
  };
}

export interface BayesPosteriorResult {
  prior: number;
  sensitivity: number;
  falsePositiveRate: number;
  truePositiveJoint: number;
  falsePositiveJoint: number;
  totalPositiveRate: number;
  posterior: number;
  liftFactor: number;
}

export function computeBayesPosterior(
  prior: number,
  sensitivity: number,
  falsePositiveRate: number,
): BayesPosteriorResult {
  const p = Math.max(0.0001, Math.min(0.9999, prior));
  const sens = Math.max(0, Math.min(1, sensitivity));
  const fpr = Math.max(0, Math.min(1, falsePositiveRate));

  const truePositiveJoint = sens * p;
  const falsePositiveJoint = fpr * (1 - p);
  const totalPositiveRate = truePositiveJoint + falsePositiveJoint;
  const posterior = totalPositiveRate > 0 ? truePositiveJoint / totalPositiveRate : 0;
  const liftFactor = p > 0 ? posterior / p : 0;

  return {
    prior: p,
    sensitivity: sens,
    falsePositiveRate: fpr,
    truePositiveJoint,
    falsePositiveJoint,
    totalPositiveRate,
    posterior,
    liftFactor,
  };
}

export function generateGitHubPagesViteConfig(repoName: string): string {
  const cleanRepo = repoName.trim().replace(/^\/+|\/+$/g, '') || 'master-math-academy';
  return `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/${cleanRepo}/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'آکادمی ریاضیات — از صفر مطلق تا پژوهش',
        short_name: 'آکادمی ریاضی',
        display: 'standalone',
        dir: 'rtl',
        lang: 'fa',
      },
    }),
  ],
});`;
}

export function generateGitHubActionsWorkflow(branch = 'main'): string {
  const cleanBranch = branch.trim() || 'main';
  return `name: Deploy Math Academy PWA to GitHub Pages

on:
  push:
    branches: ["${cleanBranch}"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build_and_deploy:
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: |
          if [ -f package-lock.json ]; then
            npm ci --legacy-peer-deps || npm install --legacy-peer-deps
          else
            npm install --legacy-peer-deps
          fi
      - run: npm run build
        env:
          VITE_BASE_PATH: /\${{ github.event.repository.name }}/
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - id: deployment
        uses: actions/deploy-pages@v4`;
}
