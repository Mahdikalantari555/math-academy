import React, { useRef, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CalendarDays,
  Download,
  Moon,
  RotateCcw,
  Sun,
  Upload,
} from 'lucide-react';
import { MATH_LESSONS } from '../data/mathLessons';
import { MATH_STAGES } from '../data/mathRoadmap';
import { MathCourseStats, MathProgressState } from '../types/course';
import { getStageProgressSummary } from '../utils/mathEngine';
import { MathText } from './MathText';

interface ProgressDashboardProps {
  progress: MathProgressState;
  stats: MathCourseStats;
  onSelectLesson: (lessonId: string) => void;
  onToggleTheme: () => void;
  onExportJson: () => void;
  onImportJson: (jsonText: string) => { ok: boolean; message: string };
  onResetProgress: () => void;
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({
  progress,
  stats,
  onSelectLesson,
  onToggleTheme,
  onExportJson,
  onImportJson,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = onImportJson(String(reader.result ?? ''));
      setImportStatus(result.message);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const bookmarkedLessons = MATH_LESSONS.filter((l) =>
    progress.bookmarkedLessonIds.includes(l.id),
  );
  const notesEntries = Object.entries(progress.lessonNotes).filter(
    ([, txt]) => txt.trim().length > 0,
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            کارنامه علمی، دفتر گزارش روزانه و پشتیبان‌گیری
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            پیگیری پیشرفت در تمام ۱۱ مرحله، مهارت‌های اکتسابی روزانه و مدیریت نسخه پشتیبان LocalStorage.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 cursor-pointer"
          >
            {progress.theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            <span>{progress.theme === 'dark' ? 'تم روشن' : 'تم تاریک'}</span>
          </button>
        </div>
      </div>

      {/* Stage-by-Stage Progress */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            پیشرفت در ۱۱ مرحله نقشه راه و زمان‌بندی واقع‌بینانه
          </h2>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <span>
              اثبات‌های ساخته‌شده: <strong className="text-slate-900 dark:text-slate-100">{progress.completedProofIds.length}/{MATH_LESSONS.length}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <span className="font-mono">{stats.completedMinutes} / {stats.totalMinutes}</span> دقیقه مطالعه
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {MATH_STAGES.map((stage) => {
            const sum = getStageProgressSummary(stage, MATH_LESSONS, progress.completedLessonIds);
            return (
              <div
                key={stage.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 p-3.5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-slate-900 dark:text-slate-100 truncate">
                    {stage.titleFa}
                  </span>
                  <span className="font-mono text-slate-500 dark:text-slate-400 shrink-0 tabular-nums">
                    {sum.completed}/{sum.total}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-sky-600 transition-all" style={{ width: `${sum.percent}%` }} />
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span>{stage.timelineWeeks}</span>
                  <span>{stage.tier}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Daily Learning Log */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-sky-600 dark:text-sky-400" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            گزارش یادگیری روزانه (Daily Learning Log)
          </h2>
        </div>

        {progress.dailyLogs.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            با قبولی در آزمون تسلط هر درس (نمره ≥ ۸۰٪)، گزارش مهارت‌های اکتسابی و موضوع بعدی شما به‌صورت خودکار اینجا ثبت می‌شود.
          </p>
        ) : (
          <div className="space-y-3">
            {progress.dailyLogs.slice(0, 10).map((log, idx) => {
              const lesson = MATH_LESSONS.find((l) => l.id === log.lessonId);
              const nextLesson = log.nextTopicId
                ? MATH_LESSONS.find((l) => l.id === log.nextTopicId)
                : null;
              return (
                <div
                  key={`${log.lessonId}-${idx}`}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 space-y-2 text-xs sm:text-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectLesson(log.lessonId)}
                      className="font-bold text-sky-800 dark:text-sky-300 hover:underline cursor-pointer"
                    >
                      {lesson?.titleFa ?? log.lessonId}
                    </button>
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {new Date(log.dateIso).toLocaleDateString('fa-IR')} · تسلط: {log.masteryScorePercent}%
                    </span>
                  </div>
                  <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong>مهارت‌های کسب‌شده: </strong>
                    {log.acquiredSkills.map((skill, sIdx) => (
                      <React.Fragment key={sIdx}>
                        {sIdx > 0 && ' · '}
                        <MathText text={skill} />
                      </React.Fragment>
                    ))}
                  </div>
                  {nextLesson && (
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      گام بعدی پیشنهادی:{' '}
                      <button
                        type="button"
                        onClick={() => onSelectLesson(nextLesson.id)}
                        className="text-sky-700 dark:text-sky-400 font-semibold hover:underline cursor-pointer"
                      >
                        {nextLesson.titleFa}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Bookmarks & Notes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-amber-600" />
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              درس‌های نشان‌شده ({bookmarkedLessons.length})
            </h2>
          </div>
          {bookmarkedLessons.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              هنوز درسی را نشان‌گذاری نکرده‌اید.
            </p>
          ) : (
            <ul className="space-y-2">
              {bookmarkedLessons.map((l) => (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => onSelectLesson(l.id)}
                    className="w-full text-right flex items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <span>{l.titleFa}</span>
                    <BookOpen className="w-4 h-4 text-sky-600 shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            یادداشت‌ها و اثبات‌های شخصی ({notesEntries.length})
          </h2>
          {notesEntries.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              یادداشت‌های شما در هر درس خودکار در این بخش جمع‌آوری می‌شود.
            </p>
          ) : (
            <div className="space-y-3">
              {notesEntries.map(([lessonId, note]) => {
                const l = MATH_LESSONS.find((item) => item.id === lessonId);
                return (
                  <div
                    key={lessonId}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-3.5 space-y-1.5"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectLesson(lessonId)}
                      className="text-xs font-bold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
                    >
                      {l?.titleFa ?? lessonId}
                    </button>
                    <p className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                      {note}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Backup & Reset */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
          پشتیبان‌گیری و انتقال داده (LocalStorage JSON)
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onExportJson}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 dark:bg-sky-600 text-white text-xs sm:text-sm font-medium hover:bg-slate-800 dark:hover:bg-sky-700 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>خروجی فایل پشتیبان (JSON)</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>بازیابی از فایل پشتیبان</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleFileChange}
            className="hidden"
          />

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-400 text-xs sm:text-sm font-medium hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>بازنشانی کل پیشرفت</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold cursor-pointer"
              >
                بله، پاک کردن قطعی
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs cursor-pointer"
              >
                انصراف
              </button>
            </div>
          )}
        </div>
        {importStatus && (
          <p className="text-xs text-sky-700 dark:text-sky-400">{importStatus}</p>
        )}
      </section>
    </div>
  );
};
