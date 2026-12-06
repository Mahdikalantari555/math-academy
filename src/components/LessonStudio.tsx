import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  FlaskConical,
  HelpCircle,
  Layers,
  ListChecks,
  Menu,
  Network,
  NotebookPen,
  ShieldCheck,
  X,
} from 'lucide-react';
import { MATH_LESSONS } from '../data/mathLessons';
import { MATH_STAGES } from '../data/mathRoadmap';
import { MathLabTab, MathLesson, MathProgressState } from '../types/course';
import { evaluateLessonMastery, MASTERY_THRESHOLD_PERCENT } from '../utils/mathEngine';

interface LessonStudioProps {
  lesson: MathLesson;
  progress: MathProgressState;
  onSelectLesson: (lessonId: string) => void;
  onToggleBookmark: (lessonId: string) => void;
  onToggleExerciseDone: (lessonId: string, exerciseId: string) => void;
  onSelectQuizOption: (questionId: string, optionIndex: number) => void;
  onSubmitMasteryCheck: (lesson: MathLesson) => void;
  onUpdateNote: (lessonId: string, note: string) => void;
  onOpenLab: (tab?: MathLabTab) => void;
  onOpenSRS: () => void;
}

export const LessonStudio: React.FC<LessonStudioProps> = ({
  lesson,
  progress,
  onSelectLesson,
  onToggleBookmark,
  onToggleExerciseDone,
  onSelectQuizOption,
  onSubmitMasteryCheck,
  onUpdateNote,
  onOpenLab,
  onOpenSRS,
}) => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});
  const [showChallengeApproach, setShowChallengeApproach] = useState(false);
  const [showSrsAnswer, setShowSrsAnswer] = useState(false);
  const [quizEvaluatedFor, setQuizEvaluatedFor] = useState<Record<string, boolean>>({});

  const currentStage = MATH_STAGES.find((s) => s.id === lesson.stageId);
  const lessonIndex = MATH_LESSONS.findIndex((l) => l.id === lesson.id);
  const prevLesson = lessonIndex > 0 ? MATH_LESSONS[lessonIndex - 1] : null;
  const nextLesson =
    lessonIndex >= 0 && lessonIndex < MATH_LESSONS.length - 1 ? MATH_LESSONS[lessonIndex + 1] : null;

  const isCompleted = progress.completedLessonIds.includes(lesson.id);
  const isBookmarked = progress.bookmarkedLessonIds.includes(lesson.id);
  const doneExercises = progress.completedExerciseIds[lesson.id] ?? [];
  const masteryEval = evaluateLessonMastery(lesson, progress.quizAnswers);
  const isQuizEvaluated = Boolean(quizEvaluatedFor[lesson.id]) || isCompleted;

  const toggleHint = (exId: string) => {
    setRevealedHints((prev) => ({ ...prev, [exId]: !prev[exId] }));
  };
  const toggleSolution = (exId: string) => {
    setRevealedSolutions((prev) => ({ ...prev, [exId]: !prev[exId] }));
  };

  const handleEvaluateMastery = () => {
    setQuizEvaluatedFor((prev) => ({ ...prev, [lesson.id]: true }));
    onSubmitMasteryCheck(lesson);
  };

  const renderSyllabusList = (onItemClick?: () => void) => (
    <div className="space-y-4">
      {MATH_STAGES.map((stage) => {
        const stageLessons = MATH_LESSONS.filter((l) => l.stageId === stage.id);
        if (stageLessons.length === 0) return null;
        return (
          <div key={stage.id} className="space-y-1.5">
            <div className="px-2 text-[11px] font-bold text-slate-500 dark:text-slate-400">
              {stage.titleFa}
            </div>
            <div className="space-y-1">
              {stageLessons.map((item) => {
                const active = item.id === lesson.id;
                const done = progress.completedLessonIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectLesson(item.id);
                      onItemClick?.();
                    }}
                    className={`w-full text-right min-h-[42px] px-3 py-2 rounded-xl text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      active
                        ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-900 dark:text-sky-200 font-semibold border border-sky-200 dark:border-sky-800'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <span className="line-clamp-2 leading-relaxed">{item.titleFa}</span>
                    {done && (
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Mobile drawer button */}
      <div className="lg:hidden mb-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(true)}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm font-medium text-slate-800 dark:text-slate-100 cursor-pointer"
        >
          <Menu className="w-4 h-4" />
          <span>فهرست مراحل و ۲۱ درس</span>
        </button>

        {lesson.recommendedLab && (
          <button
            type="button"
            onClick={() => onOpenLab(lesson.recommendedLab)}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl bg-sky-50 dark:bg-sky-950/50 text-sky-800 dark:text-sky-300 text-xs font-semibold cursor-pointer"
          >
            <FlaskConical className="w-4 h-4" />
            <span>آزمایشگاه مرتبط</span>
          </button>
        )}
      </div>

      {/* Mobile syllabus overlay drawer */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-[85vw] h-full overflow-y-auto bg-white dark:bg-slate-900 p-4 border-l border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200 dark:border-slate-800">
              <span className="font-bold text-sm text-slate-900 dark:text-slate-100">
                فهرست کل درس‌ها
              </span>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="بستن فهرست درس‌ها"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderSyllabusList(() => setMobileDrawerOpen(false))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[290px_1fr] gap-6 items-start">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="pb-3 mb-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
            <span>سرفصل ۲۱ درس جامع</span>
            <span className="font-mono text-slate-500 tabular-nums">
              {progress.completedLessonIds.length}/{MATH_LESSONS.length}
            </span>
          </div>
          {renderSyllabusList()}
        </aside>

        {/* Main 10-Part Lesson Content */}
        <main className="space-y-6 min-w-0">
          {/* Lesson Header */}
          <header className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-semibold text-sky-700 dark:text-sky-400">
                  {currentStage?.titleFa}
                </span>
                <span aria-hidden="true">·</span>
                <span>{lesson.tier}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{lesson.durationMinutes} دقیقه مطالعه عمیق</span>
              </div>

              <div className="flex items-center gap-2">
                {lesson.recommendedLab && (
                  <button
                    type="button"
                    onClick={() => onOpenLab(lesson.recommendedLab)}
                    className="hidden sm:inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-sky-50 dark:bg-sky-950/50 hover:bg-sky-100 dark:hover:bg-sky-900/60 text-sky-800 dark:text-sky-300 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <FlaskConical className="w-3.5 h-3.5" />
                    <span>آزمایشگاه مرتبط</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onToggleBookmark(lesson.id)}
                  aria-pressed={isBookmarked}
                  className={`inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                    isBookmarked
                      ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>{isBookmarked ? 'نشان‌شده' : 'نشان‌گذاری'}</span>
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 leading-snug">
                {lesson.titleFa}
              </h1>
              <p className="text-xs sm:text-sm font-mono text-slate-500 dark:text-slate-400" dir="ltr">
                {lesson.titleEn}
              </p>
            </div>

            {isCompleted && (
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <span>تسلط این درس با نمره ≥ ۸۰٪ تایید و در برنامه مرور فاصله‌دار (SRS) ثبت شده است.</span>
              </div>
            )}
          </header>

          {/* Part 1: Conceptual Foundation */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              ۱. شهود و بنیان مفهومی (Conceptual Foundation)
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {lesson.conceptualFoundation.intuition}
            </p>
            <div className="rounded-xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/70 dark:bg-amber-950/25 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-900 dark:text-amber-300">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>دام‌های ذهنی و سوءبرداشت‌های رایج که باید اصلاح شوند:</span>
              </div>
              <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-amber-950 dark:text-amber-200/90 leading-relaxed">
                {lesson.conceptualFoundation.misconceptions.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Part 2: Prerequisites */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              ۲. پیش‌نیازها و آمادگی (Prerequisites)
            </h2>
            <ul className="list-disc list-inside space-y-1 text-sm text-slate-700 dark:text-slate-300">
              {lesson.prerequisites.requiredConcepts.map((req, idx) => (
                <li key={idx}>{req}</li>
              ))}
            </ul>
            <p className="text-xs sm:text-sm text-sky-800 dark:text-sky-300 bg-sky-50/80 dark:bg-sky-950/40 rounded-xl p-3.5 border border-sky-200/70 dark:border-sky-900">
              <strong>چک آمادگی پیش از شروع:</strong> {lesson.prerequisites.readinessCheck}
            </p>
          </section>

          {/* Part 3: Formal Definition & Notation */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              ۳. تعریف رسمی و زبان نمادین (Formal Definition)
            </h2>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 text-sm sm:text-base text-slate-900 dark:text-slate-100 leading-relaxed font-medium">
              {lesson.formalDefinition.statement}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                    <th className="py-2 px-3 text-left font-mono" dir="ltr">Symbol / Notation</th>
                    <th className="py-2 px-3 text-right">معنای دقیق ریاضی</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {lesson.formalDefinition.notationTable.map((row, idx) => (
                    <tr key={idx}>
                      <td className="py-2.5 px-3 font-mono text-xs sm:text-sm text-sky-800 dark:text-sky-300 font-semibold whitespace-nowrap" dir="ltr">
                        {row.symbol}
                      </td>
                      <td className="py-2.5 px-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                        {row.meaning}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Part 4: Mathematical Derivation */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              ۴. استخراج ریاضی از اصول اولیه (Derivation)
            </h2>
            <p className="text-sm font-semibold text-sky-800 dark:text-sky-300">
              {lesson.mathematicalDerivation.title}
            </p>
            <ol className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {lesson.mathematicalDerivation.steps.map((step, idx) => (
                <li
                  key={idx}
                  className="rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3.5"
                >
                  {step}
                </li>
              ))}
            </ol>
          </section>

          {/* Part 5: Proof */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                ۵. اثبات گام‌به‌گام قضیه (Proof)
              </h2>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                روش اثبات: {lesson.proof.method}
              </span>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-4 space-y-1">
              <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {lesson.proof.theoremTitle}
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {lesson.proof.theoremStatement}
              </p>
            </div>

            <ol className="space-y-2 text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
              {lesson.proof.proofSteps.map((line, idx) => (
                <li key={idx} className="px-3 py-2 rounded-lg bg-slate-50/60 dark:bg-slate-950/40">
                  {line}
                </li>
              ))}
            </ol>
          </section>

          {/* Part 6: Worked Examples */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              ۶. مثال‌های حل‌شده پلکانی (Worked Examples)
            </h2>
            <div className="space-y-4">
              {lesson.workedExamples.map((ex, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-sky-700 dark:text-sky-400">
                      مثال {idx + 1} · سطح: {ex.level}
                    </span>
                    <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400" dir="ltr">
                      Ans: {ex.finalAnswer}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
                    {ex.problem}
                  </p>
                  <ol className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-decimal list-inside">
                    {ex.solutionSteps.map((s, sIdx) => (
                      <li key={sIdx}>{s}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </section>

          {/* Part 7: Problem Solving & Challenge */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              ۷. استراتژی حل مسئله و چالش تفکر (Problem Solving)
            </h2>
            <ul className="list-disc list-inside space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
              {lesson.problemSolving.strategies.map((st, idx) => (
                <li key={idx}>{st}</li>
              ))}
            </ul>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 p-4 space-y-3">
              <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                پرسش چالشی: {lesson.problemSolving.challengeProblem}
              </div>
              <button
                type="button"
                onClick={() => setShowChallengeApproach((v) => !v)}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                {showChallengeApproach ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                <span>{showChallengeApproach ? 'پنهان کردن تحلیل چالش' : 'نمایش ایده و تحلیل چالش'}</span>
              </button>
              {showChallengeApproach && (
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-1">
                  {lesson.problemSolving.challengeApproach}
                </p>
              )}
            </div>
          </section>

          {/* Part 8: Connections */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Network className="w-5 h-5 text-sky-600 dark:text-sky-400" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                ۸. پیوند با سایر شاخه‌های ریاضیات (Connections)
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {lesson.connections.map((conn, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 space-y-1"
                >
                  <div className="text-xs font-bold text-sky-700 dark:text-sky-400">
                    {conn.targetBranch}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {conn.explanation}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Part 9: Exercises (Hidden Hints & Solutions!) */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                ۹. تمرین‌های فعال (مفهومی، محاسباتی و اثباتی)
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                ابتدا خودتان روی کاغذ تلاش کنید، سپس راهنما یا پاسخ را باز کنید
              </span>
            </div>

            <div className="space-y-4">
              {lesson.exercises.map((ex, idx) => {
                const hintOpen = Boolean(revealedHints[ex.id]);
                const solOpen = Boolean(revealedSolutions[ex.id]);
                const exDone = doneExercises.includes(ex.id);
                return (
                  <div
                    key={ex.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                        تمرین {idx + 1} · {ex.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleExerciseDone(lesson.id, ex.id)}
                        className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                          exDone
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                            : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{exDone ? 'حل شده' : 'علامت حل‌شدن'}</span>
                      </button>
                    </div>

                    <p className="text-sm text-slate-900 dark:text-slate-100 leading-relaxed">
                      {ex.prompt}
                    </p>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleHint(ex.id)}
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
                        <span>{hintOpen ? 'بستن راهنما' : 'نمایش راهنما'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleSolution(ex.id)}
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        {solOpen ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5 text-sky-600" />}
                        <span>{solOpen ? 'پنهان کردن پاسخ تشریحی' : 'نمایش پاسخ تشریحی'}</span>
                      </button>
                    </div>

                    {hintOpen && (
                      <div className="rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 p-3 text-xs text-amber-950 dark:text-amber-200">
                        <strong>راهنما:</strong> {ex.hint}
                      </div>
                    )}

                    {solOpen && (
                      <div className="rounded-lg bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-900 p-3 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                        <strong className="text-emerald-700 dark:text-emerald-400">پاسخ تشریحی:</strong>{' '}
                        {ex.solution}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Part 10: Retrieval Practice & Mastery Gate (>= 80%) */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                ۱۰. بازیابی فعال (Retrieval Practice) و آزمون تسلط ≥ ۸۰٪
              </h2>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 space-y-3">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                پرسش‌های بازیابی از حافظه (بدون نگاه به جزوه پاسخ دهید):
              </div>
              <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                {lesson.retrievalPractice.prompts.map((p, idx) => (
                  <li key={idx}>{p}</li>
                ))}
              </ul>

              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
                <div className="text-xs font-semibold text-sky-800 dark:text-sky-300">
                  کارت مرور فاصله‌دار (SRS): {lesson.retrievalPractice.srsPrompt}
                </div>
                <button
                  type="button"
                  onClick={() => setShowSrsAnswer((v) => !v)}
                  className="text-xs font-medium text-sky-700 dark:text-sky-400 underline cursor-pointer"
                >
                  {showSrsAnswer ? 'پنهان کردن پاسخ کارت SRS' : 'بررسی پاسخ کارت SRS'}
                </button>
                {showSrsAnswer && (
                  <p className="text-xs text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-800">
                    {lesson.retrievalPractice.srsAnswer}
                  </p>
                )}
              </div>
            </div>

            {/* Mastery Quiz */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                  <ListChecks className="w-4 h-4 text-sky-600" />
                  <span>آزمون تسلط درس (حداقل نمره قبولی: {MASTERY_THRESHOLD_PERCENT}٪)</span>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {masteryEval.answeredCount} / {masteryEval.totalQuestions} پاسخ انتخاب شده
                </span>
              </div>

              {lesson.masteryQuiz.map((q, qIdx) => {
                const chosen = progress.quizAnswers[q.id];
                const isRight = chosen === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3 bg-slate-50/40 dark:bg-slate-950/30"
                  >
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      سوال {qIdx + 1} · مفهوم: {q.conceptTag}
                    </div>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {q.prompt}
                    </p>
                    <div className="space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const selected = chosen === optIdx;
                        let cls =
                          'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-400';
                        if (isQuizEvaluated) {
                          if (optIdx === q.correctIndex) {
                            cls =
                              'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100';
                          } else if (selected && optIdx !== q.correctIndex) {
                            cls =
                              'border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100';
                          }
                        } else if (selected) {
                          cls =
                            'border-sky-600 bg-sky-50 dark:bg-sky-950/50 text-sky-950 dark:text-sky-100';
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => onSelectQuizOption(q.id, optIdx)}
                            className={`w-full text-right min-h-[44px] px-4 py-2 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {isQuizEvaluated && typeof chosen === 'number' && (
                      <p
                        className={`text-xs p-3 rounded-lg border ${
                          isRight
                            ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200'
                            : 'bg-amber-50/70 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200'
                        }`}
                      >
                        <strong>{isRight ? 'صحیح:' : 'توضیح استاد:'}</strong> {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={masteryEval.answeredCount < masteryEval.totalQuestions}
                  onClick={handleEvaluateMastery}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-sky-600 disabled:opacity-40 hover:bg-slate-800 dark:hover:bg-sky-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>ثبت و ارزیابی تسلط (آستانه ۸۰٪)</span>
                </button>

                {isCompleted && (
                  <button
                    type="button"
                    onClick={onOpenSRS}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
                  >
                    <Layers className="w-4 h-4" />
                    <span>مشاهده کارت در صف مرور فاصله‌دار (SRS)</span>
                  </button>
                )}
              </div>

              {isQuizEvaluated && (
                <div
                  className={`rounded-xl border p-4 space-y-2 ${
                    masteryEval.passed
                      ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30'
                      : 'border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30'
                  }`}
                >
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    نمره تسلط شما: <span className="tabular-nums">{masteryEval.scorePercent}%</span> (
                    {masteryEval.correctCount} از {masteryEval.totalQuestions}) —{' '}
                    {masteryEval.passed ? 'تسلط تایید شد!' : 'هنوز به ۸۰٪ نرسیده‌اید'}
                  </div>

                  {!masteryEval.passed && masteryEval.weakConceptTags.length > 0 && (
                    <div className="text-xs text-amber-950 dark:text-amber-200 space-y-1">
                      <div>
                        <strong>نقاط ضعف شناسایی‌شده:</strong> {masteryEval.weakConceptTags.join(' · ')}
                      </div>
                      <div>
                        <strong>توصیه مرور پیش‌نیاز:</strong> {masteryEval.prerequisiteHints.join(' | ')}
                      </div>
                    </div>
                  )}

                  {masteryEval.passed && (
                    <div className="text-xs text-emerald-900 dark:text-emerald-200">
                      <strong>مهارت‌های ثبت‌شده در کارنامه:</strong> {lesson.acquiredSkills.join(' · ')}
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>

          {/* Personal Notes */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="lesson-note-area" className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                <NotebookPen className="w-4 h-4 text-sky-600" />
                <span>دفترچه یادداشت و اثبات شخصی شما (ذخیره خودکار در LocalStorage)</span>
              </label>
            </div>
            <textarea
              id="lesson-note-area"
              rows={3}
              value={progress.lessonNotes[lesson.id] ?? ''}
              onChange={(e) => onUpdateNote(lesson.id, e.target.value)}
              placeholder="ایده‌های کلیدی، پرسش‌های پژوهشی یا خلاصه اثبات این درس را به زبان خودتان بنویسید..."
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </section>

          {/* Prev / Next Navigation */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
            {prevLesson ? (
              <button
                type="button"
                onClick={() => onSelectLesson(prevLesson.id)}
                className="inline-flex items-center justify-center sm:justify-start gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                <ArrowRight className="w-4 h-4 shrink-0" />
                <span className="truncate">درس قبلی: {prevLesson.titleFa}</span>
              </button>
            ) : (
              <div />
            )}

            {nextLesson && (
              <button
                type="button"
                onClick={() => onSelectLesson(nextLesson.id)}
                className="inline-flex items-center justify-center sm:justify-end gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 dark:hover:bg-sky-700 text-white text-xs sm:text-sm font-semibold cursor-pointer"
              >
                <span className="truncate">درس بعدی: {nextLesson.titleFa}</span>
                <ArrowLeft className="w-4 h-4 shrink-0" />
              </button>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
