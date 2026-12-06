import React, { useState } from 'react';
import {
  ArrowLeft,
  BookMarked,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Play,
  Repeat,
  Sparkles,
} from 'lucide-react';
import heroMathImg from '../assets/images/hero_math_academy_1796572182459.jpg';
import { MATH_LESSONS } from '../data/mathLessons';
import { MATH_STAGES } from '../data/mathRoadmap';
import { MathCourseStats, MathProgressState, TopicTier } from '../types/course';
import { getStageProgressSummary } from '../utils/mathEngine';
import { MathText } from './MathText';

interface CourseOverviewProps {
  progress: MathProgressState;
  stats: MathCourseStats;
  onSelectLesson: (lessonId: string) => void;
  onOpenDiagnostic: () => void;
  onOpenSRS: () => void;
  onOpenLab: () => void;
  onOpenGlossary: () => void;
}

type TierFilter = 'all' | TopicTier;

export const CourseOverview: React.FC<CourseOverviewProps> = ({
  progress,
  stats,
  onSelectLesson,
  onOpenDiagnostic,
  onOpenSRS,
  onOpenLab,
  onOpenGlossary,
}) => {
  const [imgError, setImgError] = useState(false);
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');
  const [expandedStages, setExpandedStages] = useState<Record<string, boolean>>({
    'stage-1': true,
    'stage-2': true,
    'stage-3': true,
  });

  const activeLesson =
    MATH_LESSONS.find((l) => l.id === progress.activeLessonId) ?? MATH_LESSONS[0];
  const hasStarted = progress.completedLessonIds.length > 0 || progress.diagnosticCompleted;

  const toggleStage = (stageId: string) => {
    setExpandedStages((prev) => ({ ...prev, [stageId]: !prev[stageId] }));
  };

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    for (const s of MATH_STAGES) next[s.id] = true;
    setExpandedStages(next);
  };

  const collapseAll = () => {
    setExpandedStages({});
  };

  const filteredStages = MATH_STAGES.filter((stage) => {
    if (tierFilter === 'all') return true;
    if (stage.tier === tierFilter) return true;
    return stage.topics.some((t) => t.tier === tierFilter);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-sky-700 dark:text-sky-400">
            <span className="whitespace-nowrap">دوره ویژه فیزیک (مکانیک تا کوانتوم و نسبیت)</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">۱۱ مرحله از صفر مطلق</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">اثبات‌نویسی گام‌به‌گام برای مبتدی‌ها</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-slate-900 dark:text-slate-100 leading-[1.2] text-balance">
            ریاضیات برای فیزیک: از معنای عدد تا فیزیک نظری و پژوهش
          </h1>

          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            بدون نیاز به هیچ پیش‌زمینه قبلی از حساب و کسرها شروع کنید. در هر درس با روش ۱۰بخشی — از شهود فیزیکی، تعریف نمادین و کارگاه تعاملی اثبات‌نویسی خط‌به‌خط تا آزمایشگاه نوسانگر و مرور فاصله‌دار — زبان واقعی قوانین طبیعت را یاد می‌گیرید.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onSelectLesson(activeLesson.id)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 dark:hover:bg-sky-700 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4 shrink-0" />
              <span>
                {hasStarted ? `ادامه یادگیری (${activeLesson.titleFa.split(':')[0]})` : 'شروع از صفر مطلق (درس ۱.۱)'}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenDiagnostic}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm font-medium transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>
                {progress.diagnosticCompleted ? 'بازبینی آزمون تشخیصی' : 'آزمون تشخیصی و سطح‌یابی'}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenGlossary}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/40 hover:bg-sky-100 dark:hover:bg-sky-900/60 text-sky-800 dark:text-sky-300 text-sm font-medium transition-colors cursor-pointer"
            >
              <BookMarked className="w-4 h-4 shrink-0" />
              <span>جدول جامع نمادها و ثابت‌ها</span>
            </button>
          </div>
        </div>

        <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 aspect-video shadow-sm">
          {!imgError ? (
            <img
              src={heroMathImg}
              alt="تصویرسازی نقشه ریاضیات فیزیک: مارپیچ طلایی، انتگرال ریمان، میدان برداری و منیفلد توپولوژیک"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover block"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-slate-200 bg-gradient-to-br from-slate-900 to-sky-950">
              <Compass className="w-10 h-10 text-sky-400 mb-3" />
              <p className="text-sm font-semibold">آکادمی ریاضیات برای فیزیک — از صفر مطلق تا پژوهش</p>
              <p className="text-xs text-slate-400 mt-1">۱۱ مرحله · ۲۱ درس جامع ۱۰بخشی · کارگاه اثبات و شبیه‌ساز فیزیک</p>
            </div>
          )}
        </div>
      </section>

      {/* 4-Column KPI Strip */}
      <section aria-label="خلاصه وضعیت یادگیری" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">پیشرفت کل دوره</div>
          <div className="mt-1.5 flex items-baseline justify-between gap-2">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 tabular-nums">
              {stats.completionPercent}%
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {stats.completedLessons} از {stats.totalLessons} درس
            </span>
          </div>
          <div className="mt-3 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-sky-600 transition-all"
              style={{ width: `${stats.completionPercent}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">دقت آزمون‌های تسلط (≥۸۰٪)</div>
          <div className="mt-1.5 flex items-baseline justify-between gap-2">
            <span className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {stats.masteryAccuracyPercent}%
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {stats.correctMasteryQuestions} از {stats.answeredMasteryQuestions} پرسش
            </span>
          </div>
          <div className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            آستانه قبولی هر درس: ۸۰٪
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenSRS}
          className="text-right rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-400 dark:hover:border-sky-600 p-4 sm:p-5 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>مرور فاصله‌دار (SRS)</span>
            <Repeat className="w-4 h-4 text-sky-600 dark:text-sky-400" />
          </div>
          <div className="mt-1.5 flex items-baseline justify-between gap-2">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 tabular-nums">
              {stats.dueSrsCount}
            </span>
            <span className="text-xs text-sky-700 dark:text-sky-400 font-medium">
              کارت آماده مرور
            </span>
          </div>
          <div className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            کلیک برای شروع بازیابی فعال
          </div>
        </button>

        <button
          type="button"
          onClick={onOpenLab}
          className="text-right rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-400 dark:hover:border-sky-600 p-4 sm:p-5 transition-colors cursor-pointer"
        >
          <div className="text-xs text-slate-500 dark:text-slate-400">تسلط بر اثبات‌ها و شبیه‌ساز</div>
          <div className="mt-1.5 flex items-baseline justify-between gap-2">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 tabular-nums">
              {progress.completedProofIds.length}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              از {stats.totalLessons} اثبات تکمیل‌شده
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono tabular-nums">{stats.xp} XP</span>
            <span className="text-sky-700 dark:text-sky-400 font-medium">باز کردن آزمایشگاه ←</span>
          </div>
        </button>
      </section>

      {/* Beginner 4-Habit Proof & Physics Method Strip */}
      <section aria-label="چگونه از صفر ریاضیات فیزیک و اثبات‌نویسی را یاد بگیریم" className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
            چگونه یک مبتدی از صفر اثبات‌نویسی و ریاضیات فیزیک را می‌آموزد؟
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            در بخش ۵ هر درس، همین ۴ گام را به‌صورت تعاملی تمرین می‌کنید
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              num: '۰۱',
              title: 'تفکیک فرض از حکم',
              desc: 'پیش از هر محاسبه، دقیقاً مشخص می‌کنیم «چه چیزهایی را داریم» و «چه چیزی را باید نشان دهیم».',
            },
            {
              num: '۰۲',
              title: 'ترجمه واژه‌ها به نماد',
              desc: 'مفاهیم کیفی (مثل عدد زوج، خط مماس یا میرایی) را به یک معادله یا تعریف دقیق تبدیل می‌کنیم.',
            },
            {
              num: '۰۳',
              title: 'چراییِ هر گام منطقی',
              desc: 'هیچ خطی بدون دلیل مجاز نیست؛ کنار هر مرحله توضیح داده می‌شود کدام اصل یا قانون آن را مجاز کرده است.',
            },
            {
              num: '۰۴',
              title: 'چک فیزیکی و ساخت دوباره',
              desc: 'پس از فهم خط‌به‌خط، گام‌های به‌هم‌ریخته را خودتان سرهم می‌کنید و معادله را در آزمایشگاه فیزیک می‌سنجید.',
            },
          ].map((habit) => (
            <div
              key={habit.num}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 space-y-1.5"
            >
              <div className="font-mono text-xs font-bold text-sky-700 dark:text-sky-400 tabular-nums">
                {habit.num}
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{habit.title}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{habit.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Hierarchical 11-Stage Roadmap Section */}
      <section className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
              نقشه راه جامع ۱۱ مرحله‌ای (از مبانی تا پژوهش)
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              ساختار پیش‌نیازها، منابع دانشگاهی استاندارد با شماره فصل، اولویت یادگیری و زمان‌بندی واقع‌بینانه.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: 'همه مراحل' },
                { id: 'ضروری (Core)', label: 'ضروری (Core)' },
                { id: 'پیشرفته (Advanced)', label: 'پیشرفته (Advanced)' },
                { id: 'تخصصی (Specialized)', label: 'تخصصی (Specialized)' },
              ] as { id: TierFilter; label: string }[]
            ).map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setTierFilter(filter.id)}
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                  tierFilter === filter.id
                    ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/50 text-sky-800 dark:text-sky-300'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {filter.label}
              </button>
            ))}

            <button
              type="button"
              onClick={expandAll}
              className="min-h-[38px] px-3 py-1.5 rounded-xl text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
            >
              باز کردن همه
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="min-h-[38px] px-3 py-1.5 rounded-xl text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
            >
              بستن همه
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {filteredStages.map((stage) => {
            const isExpanded = Boolean(expandedStages[stage.id]);
            const stageSummary = getStageProgressSummary(
              stage,
              MATH_LESSONS,
              progress.completedLessonIds,
            );
            const prereqNames = stage.prerequisiteStageIds
              .map((pid) => MATH_STAGES.find((s) => s.id === pid)?.titleFa.split(':')[0])
              .filter(Boolean);

            const visibleTopics =
              tierFilter === 'all'
                ? stage.topics
                : stage.topics.filter((t) => t.tier === tierFilter || stage.tier === tierFilter);

            return (
              <article
                key={stage.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleStage(stage.id)}
                  aria-expanded={isExpanded}
                  className="w-full text-right p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-slate-950/40 transition-colors cursor-pointer"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-sky-700 dark:text-sky-400">
                        {stage.tier}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <CalendarClock className="w-3.5 h-3.5" />
                        {stage.timelineWeeks} ({stage.dailyPaceMinutes} دقیقه/روز)
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {prereqNames.length > 0
                          ? `پیش‌نیاز: ${prereqNames.join('، ')}`
                          : 'بدون پیش‌نیاز (شروع از صفر مطلق)'}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                      {stage.titleFa}
                    </h3>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400" dir="ltr">
                      {stage.titleEn}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0 self-end sm:self-center">
                    {stageSummary.total > 0 && (
                      <div className="text-left">
                        <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                          {stageSummary.completed} / {stageSummary.total} درس تعاملی
                        </div>
                        <div className="w-28 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 mt-1 overflow-hidden">
                          <div
                            className="h-full bg-emerald-600"
                            style={{ width: `${stageSummary.percent}%` }}
                          />
                        </div>
                      </div>
                    )}
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5 bg-slate-50/40 dark:bg-slate-950/30">
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      <MathText text={stage.overview} />
                    </p>

                    {/* Textbooks */}
                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                        <BookMarked className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                        <span>منابع مرجع و ترتیب مطالعه فصل‌ها:</span>
                      </div>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300">
                        {stage.resources.map((res, rIdx) => (
                          <li key={rIdx} className="flex flex-col rounded-lg bg-slate-50 dark:bg-slate-950 p-2.5 border border-slate-100 dark:border-slate-800">
                            <span className="font-semibold text-slate-900 dark:text-slate-100" dir="ltr">
                              {res.title} — {res.author}
                            </span>
                            <span className="text-slate-500 dark:text-slate-400 mt-0.5">
                              {res.role} · {res.chapters}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Subtopics */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {visibleTopics.map((topic) => {
                        const isLessonDone =
                          topic.lessonId && progress.completedLessonIds.includes(topic.lessonId);
                        return (
                          <div
                            key={topic.id}
                            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between gap-3"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                                <span>{topic.tier}</span>
                                {isLessonDone && (
                                  <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold">
                                    <CheckCircle2 className="w-3.5 h-3.5" /> تسلط یافته
                                  </span>
                                )}
                              </div>
                              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                                <MathText text={topic.titleFa} />
                              </h4>
                              <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400" dir="ltr">
                                {topic.titleEn}
                              </p>
                              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                                <MathText text={topic.summary} />
                              </p>
                            </div>

                            {topic.lessonId && (
                              <button
                                type="button"
                                onClick={() => onSelectLesson(topic.lessonId!)}
                                className="inline-flex items-center justify-between min-h-[40px] px-3 py-1.5 rounded-xl bg-sky-50 dark:bg-sky-950/60 hover:bg-sky-100 dark:hover:bg-sky-900/60 text-sky-800 dark:text-sky-300 text-xs font-semibold transition-colors cursor-pointer"
                              >
                                <span className="inline-flex items-center gap-1.5">
                                  <BookOpen className="w-3.5 h-3.5" />
                                  مطالعه درس ۱۰بخشی و آزمون تسلط
                                </span>
                                <ArrowLeft className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
