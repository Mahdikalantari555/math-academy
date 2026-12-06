import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Clock, PlusCircle, Repeat } from 'lucide-react';
import { MATH_LESSONS } from '../data/mathLessons';
import { MathProgressState } from '../types/course';
import { getDueSRSCards, SRSQuality } from '../utils/mathEngine';
import { MathText } from './MathText';

interface SRSReviewViewProps {
  progress: MathProgressState;
  onRateSRSCard: (lessonId: string, quality: SRSQuality) => void;
  onAddLessonToSRS: (lessonId: string) => void;
  onOpenLesson: (lessonId: string) => void;
}

export const SRSReviewView: React.FC<SRSReviewViewProps> = ({
  progress,
  onRateSRSCard,
  onAddLessonToSRS,
  onOpenLesson,
}) => {
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [showAllCards, setShowAllCards] = useState(false);

  const nowIso = new Date().toISOString();
  const dueCards = getDueSRSCards(progress.srsCards, nowIso);
  const allCards = Object.values(progress.srsCards).sort(
    (a, b) => Date.parse(a.nextReviewIso) - Date.parse(b.nextReviewIso),
  );

  const displayedCards = showAllCards ? allCards : dueCards;

  const toggleReveal = (lessonId: string) => {
    setRevealedIds((prev) => ({ ...prev, [lessonId]: !prev[lessonId] }));
  };

  const handleRate = (lessonId: string, quality: SRSQuality) => {
    onRateSRSCard(lessonId, quality);
    setRevealedIds((prev) => ({ ...prev, [lessonId]: false }));
  };

  const lessonsNotInSrs = MATH_LESSONS.filter((l) => !progress.srsCards[l.id]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            مرور فاصله‌دار و بازیابی فعال (Spaced Repetition)
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            به جای بازخوانی منفعل، بدون دیدن پاسخ مفهوم و منطق اثبات را از حافظه بازیابی کنید و تسلط خود را درجه‌بندی نمایید.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowAllCards(false)}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
              !showAllCards
                ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300'
                : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            آماده مرور امروز ({dueCards.length})
          </button>
          <button
            type="button"
            onClick={() => setShowAllCards(true)}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
              showAllCards
                ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300'
                : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            همه کارت‌ها ({allCards.length})
          </button>
        </div>
      </div>

      {displayedCards.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto">
            {allCards.length > 0 ? <CheckCircle2 className="w-6 h-6" /> : <Repeat className="w-6 h-6" />}
          </div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            {allCards.length > 0
              ? 'همه مرورهای امروز با موفقیت انجام شد!'
              : 'هنوز کارتی در صف مرور فاصله‌دار ثبت نشده است'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-lg mx-auto">
            {allCards.length > 0
              ? 'می‌توانید از دکمه «همه کارت‌ها» برای تمرین اضافه استفاده کنید یا درس جدیدی را در استودیو به پایان برسانید.'
              : 'با گذراندن آزمون تسلط هر درس (≥ ۸۰٪) کارت آن خودکار اینجا زمان‌بندی می‌شود، یا می‌توانید هم‌اکنون کارت‌های دلخواه را اضافه کنید.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {displayedCards.map((card) => {
            const lesson = MATH_LESSONS.find((l) => l.id === card.lessonId);
            if (!lesson) return null;
            const revealed = Boolean(revealedIds[card.lessonId]);
            const dueDate = new Date(card.nextReviewIso).toLocaleDateString('fa-IR');

            return (
              <article
                key={card.lessonId}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-sky-700 dark:text-sky-400">
                    {lesson.titleFa}
                  </span>
                  <div className="flex items-center gap-3 tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      بازه فعلی: {card.intervalDays} روز · مرور بعدی: {dueDate}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenLesson(lesson.id)}
                      className="inline-flex items-center gap-1 text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>باز کردن درس</span>
                    </button>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 text-base font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
                  <MathText text={lesson.retrievalPractice.srsPrompt} />
                </div>

                {!revealed ? (
                  <button
                    type="button"
                    onClick={() => toggleReveal(card.lessonId)}
                    className="min-h-[44px] px-5 py-2 rounded-xl bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 dark:hover:bg-sky-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    نمایش پاسخ اثباتی و مفهومی
                  </button>
                ) : (
                  <div className="space-y-4">
                    <div className="rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                      <strong className="text-emerald-800 dark:text-emerald-400">پاسخ کلیدی: </strong>
                      <MathText text={lesson.retrievalPractice.srsAnswer} />
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        چقدر روان بدون نگاه کردن پاسخ دادید؟ (زمان مرور بعدی خودکار تنظیم می‌شود)
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleRate(card.lessonId, 'hard')}
                          className="min-h-[44px] px-4 py-2 rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 text-rose-800 dark:text-rose-300 text-xs font-semibold hover:bg-rose-100 dark:hover:bg-rose-950/50 cursor-pointer"
                        >
                          سخت — مرور مجدد فردا (۱ روز)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRate(card.lessonId, 'good')}
                          className="min-h-[44px] px-4 py-2 rounded-xl border border-sky-300 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/30 text-sky-800 dark:text-sky-300 text-xs font-semibold hover:bg-sky-100 dark:hover:bg-sky-950/50 cursor-pointer"
                        >
                          متوسط — افزایش فاصله استاندارد
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRate(card.lessonId, 'easy')}
                          className="min-h-[44px] px-4 py-2 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 text-xs font-semibold hover:bg-emerald-100 dark:hover:bg-emerald-950/50 cursor-pointer"
                        >
                          مسلط — فاصله طولانی
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Quick Add Lessons to SRS */}
      {lessonsNotInSrs.length > 0 && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            افزودن دستی کارت از سایر درس‌ها به صف مرور فاصله‌دار
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {lessonsNotInSrs.slice(0, 6).map((l) => (
              <div
                key={l.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 px-3.5 py-2.5"
              >
                <span className="text-xs font-medium text-slate-800 dark:text-slate-200 truncate">
                  {l.titleFa}
                </span>
                <button
                  type="button"
                  onClick={() => onAddLessonToSRS(l.id)}
                  className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/60 hover:bg-sky-100 text-sky-800 dark:text-sky-300 text-xs font-semibold shrink-0 cursor-pointer"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>افزودن</span>
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
