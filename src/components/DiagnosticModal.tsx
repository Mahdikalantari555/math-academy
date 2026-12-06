import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, HelpCircle, X, XCircle } from 'lucide-react';
import { DIAGNOSTIC_QUESTIONS } from '../data/mathDiagnostic';
import { MATH_LESSONS } from '../data/mathLessons';
import { evaluateDiagnostic } from '../utils/mathEngine';
import { MathText } from './MathText';

interface DiagnosticModalProps {
  isOpen: boolean;
  initialAnswers: Record<string, number>;
  onClose: () => void;
  onCompleteDiagnostic: (
    answers: Record<string, number>,
    recommendedLessonId: string,
    goToLesson: boolean,
  ) => void;
}

export const DiagnosticModal: React.FC<DiagnosticModalProps> = ({
  isOpen,
  initialAnswers,
  onClose,
  onCompleteDiagnostic,
}) => {
  const [answers, setAnswers] = useState<Record<string, number>>(initialAnswers);
  const [submitted, setSubmitted] = useState(
    Object.keys(initialAnswers).length === DIAGNOSTIC_QUESTIONS.length,
  );

  if (!isOpen) return null;

  const evaluation = evaluateDiagnostic(DIAGNOSTIC_QUESTIONS, answers);
  const recommendedLesson =
    MATH_LESSONS.find((l) => l.id === evaluation.recommendedStartLessonId) ?? MATH_LESSONS[0];
  const allAnswered = evaluation.answeredCount === DIAGNOSTIC_QUESTIONS.length;

  const handleSelect = (qId: string, optionIdx: number) => {
    setAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
    setSubmitted(false);
  };

  const handleEvaluate = () => {
    setSubmitted(true);
    onCompleteDiagnostic(answers, evaluation.recommendedStartLessonId, false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="diagnostic-modal-title"
    >
      <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm">
          <div>
            <h2 id="diagnostic-modal-title" className="text-lg font-bold text-slate-900 dark:text-slate-100">
              ارزیابی اولیه بدون پیش‌فرض (سطح‌یابی تشخیصی)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              هدف این آزمون مچ‌گیری نیست؛ می‌خواهیم دقیقاً بفهمیم نقطه شروع بی‌نقص شما کجاست.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره ارزیابی"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {DIAGNOSTIC_QUESTIONS.map((q, idx) => {
            const chosen = answers[q.id];
            const isCorrect = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-sky-700 dark:text-sky-400">
                    پرسش {idx + 1} · {q.domain}
                  </span>
                  {submitted && typeof chosen === 'number' && (
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        isCorrect
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" /> تسلط مفهومی
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" /> نیازمند مرور پایه
                        </>
                      )}
                    </span>
                  )}
                </div>

                <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                  <MathText text={q.prompt} />
                </p>

                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    let borderClass =
                      'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-400';
                    if (submitted) {
                      if (optIdx === q.correctIndex) {
                        borderClass =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100';
                      } else if (selected && optIdx !== q.correctIndex) {
                        borderClass =
                          'border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100';
                      }
                    } else if (selected) {
                      borderClass =
                        'border-sky-600 bg-sky-50 dark:bg-sky-950/50 text-sky-950 dark:text-sky-100';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelect(q.id, optIdx)}
                        className={`w-full text-right min-h-[44px] px-4 py-2.5 rounded-xl border text-sm transition-colors cursor-pointer ${borderClass}`}
                      >
                        <MathText text={opt} />
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <p className="text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 rounded-lg p-3 border border-slate-200 dark:border-slate-800 leading-relaxed">
                    <strong className="text-slate-900 dark:text-slate-100">تحلیل استاد:</strong>{' '}
                    <MathText text={q.diagnosticNote} />
                  </p>
                )}
              </div>
            );
          })}

          {submitted && (
            <div className="rounded-xl border border-sky-200 dark:border-sky-900 bg-sky-50/70 dark:bg-sky-950/30 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  نتیجه تشخیصی شما: {evaluation.correctCount} از {evaluation.total} (
                  <span className="tabular-nums">{evaluation.scorePercent}%</span>)
                </h3>
              </div>

              {evaluation.weakDomains.length > 0 ? (
                <div className="text-sm text-slate-700 dark:text-slate-300">
                  <span className="font-semibold">حوزه‌های نیازمند تقویت پایه: </span>
                  {evaluation.weakDomains.join(' · ')}
                </div>
              ) : (
                <p className="text-sm text-emerald-800 dark:text-emerald-300">
                  تسلط شما بر تمام مبانی حساب، جبر، منطق و استقرا عالی است! مسیر پیشنهادی آماده ورود به حساب دیفرانسیل و انتگرال است.
                </p>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-sky-200/80 dark:border-sky-900">
                <div className="text-sm text-slate-800 dark:text-slate-200">
                  <span className="text-slate-500 dark:text-slate-400">درس شروع پیشنهادی: </span>
                  <strong>{recommendedLesson.titleFa}</strong>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onCompleteDiagnostic(answers, evaluation.recommendedStartLessonId, true)
                  }
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-sm font-medium transition-colors cursor-pointer shrink-0"
                >
                  <span>شروع از درس پیشنهادی</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <HelpCircle className="w-4 h-4" />
              پاسخ‌داده‌شده: <strong className="tabular-nums">{evaluation.answeredCount}</strong> از{' '}
              <strong className="tabular-nums">{DIAGNOSTIC_QUESTIONS.length}</strong>
            </span>

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onCompleteDiagnostic(answers, 'lesson-1-1', true)}
                className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium cursor-pointer"
              >
                شروع مستقیم از صفر مطلق (درس ۱.۱)
              </button>
              <button
                type="button"
                disabled={!allAnswered}
                onClick={handleEvaluate}
                className="w-full sm:w-auto min-h-[44px] px-5 py-2 rounded-xl bg-slate-900 dark:bg-sky-600 disabled:opacity-40 text-white text-sm font-medium hover:bg-slate-800 dark:hover:bg-sky-700 transition-colors cursor-pointer"
              >
                تحلیل و نمایش مسیر پیشنهادی
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
