import React, { useMemo, useState } from 'react';
import { BookMarked, Compass, Info, Search, Sparkles } from 'lucide-react';
import { GLOSSARY_CATEGORIES, MATH_GLOSSARY } from '../data/mathGlossary';
import { GlossaryCategory, GlossaryEntry } from '../types/course';
import { filterGlossaryEntries } from '../utils/latexEngine';
import { LatexFormula, MathText } from './MathText';

interface SymbolsAtlasViewProps {
  onGoToLesson?: (lessonId: string) => void;
}

const CATEGORY_BADGES: Record<GlossaryCategory, string> = {
  greek: 'حروف یونانی',
  constants: 'ثابت بنیادی',
  algebra_fractions: 'جبر و کسر',
  sets_logic: 'منطق و اثبات',
  calculus_vectors: 'حساب و بردار',
  linear_quantum: 'ماتریس و کوانتوم',
};

export const SymbolsAtlasView: React.FC<SymbolsAtlasViewProps> = ({ onGoToLesson }) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<GlossaryCategory | 'all'>('all');
  const [selectedId, setSelectedId] = useState<string>(MATH_GLOSSARY[0].id);

  const filteredEntries = useMemo(
    () => filterGlossaryEntries(MATH_GLOSSARY, query, selectedCategory),
    [query, selectedCategory],
  );

  const activeEntry: GlossaryEntry | null =
    filteredEntries.find((e) => e.id === selectedId) ?? filteredEntries[0] ?? null;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Header Banner */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-700 dark:text-sky-400">
              <BookMarked className="w-4 h-4" />
              <span>مرجع جامع و همیشه در دسترس دانشجوی ریاضی و فیزیک</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
              جدول جامع نمادها، حروف یونانی، ثابت‌ها و عملگرها
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-7">
              هر نماد، حرف یونانی یا ثابت فیزیکی که در درس‌ها و مقاله‌ها تکرار می‌شود همراه با{' '}
              <strong className="text-slate-800 dark:text-slate-200">تلفظ دقیق فارسی و انگلیسی</strong>،{' '}
              <strong className="text-slate-800 dark:text-slate-200">مقدار یا یکای استاندارد</strong>،{' '}
              <strong className="text-slate-800 dark:text-slate-200">مثال واقعی</strong> و{' '}
              <strong className="text-slate-800 dark:text-slate-200">نکته کلیدی برای مبتدی‌ها</strong> در اینجا جمع‌آوری شده است.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 shrink-0">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-3 py-2.5 text-center">
              <div className="text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                {MATH_GLOSSARY.length}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">کل نمادها</div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-3 py-2.5 text-center">
              <div className="text-lg font-bold text-sky-700 dark:text-sky-400 tabular-nums">
                {MATH_GLOSSARY.filter((g) => g.category === 'greek').length}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">حرف یونانی</div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-3 py-2.5 text-center">
              <div className="text-lg font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                {MATH_GLOSSARY.filter((g) => g.category === 'constants').length}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">ثابت بنیادی</div>
            </div>
          </div>
        </div>

        {/* Search & Category Filter */}
        <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجو بر اساس نام فارسی/انگلیسی، تلفظ (مثلاً پلانک، آلفا، دیورژانس)، مقدار یا نماد لاتکس..."
              aria-label="جستجو در جدول نمادها و ثابت‌ها"
              className="w-full min-h-[44px] pr-10 pl-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/40 focus:border-sky-500"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {GLOSSARY_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-slate-900 dark:bg-sky-600 text-white border-slate-900 dark:border-sky-600'
                      : 'bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Spotlight Detail Inspector for Currently Selected Entry */}
      {activeEntry && (
        <section
          aria-label="جزئیات نماد انتخاب‌شده"
          className="rounded-2xl border border-sky-200 dark:border-sky-800 bg-sky-50/50 dark:bg-sky-950/30 p-4 sm:p-5"
        >
          <div className="grid lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-3 flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border border-sky-200 dark:border-sky-800 bg-white dark:bg-slate-900 flex items-center justify-center text-2xl sm:text-3xl text-slate-900 dark:text-slate-100 shrink-0">
                <LatexFormula latex={activeEntry.symbolLatex} />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                  {CATEGORY_BADGES[activeEntry.category]}
                </span>
                <h2 className="font-bold text-base sm:text-lg text-slate-900 dark:text-slate-100">
                  {activeEntry.nameFa}
                </h2>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {activeEntry.nameEn} · تلفظ: <strong className="text-slate-800 dark:text-slate-200">{activeEntry.pronunciationFa}</strong> ({activeEntry.pronunciationPhonetic})
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-1.5">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                کاربرد و تعریف:
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-6">
                <MathText text={activeEntry.meaningFa} />
              </p>
              <div className="text-xs text-amber-800 dark:text-amber-300 flex items-start gap-1.5 pt-1">
                <Sparkles className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                <span>
                  <strong>نکته مبتدی:</strong> <MathText text={activeEntry.beginnerTip} />
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-1.5">
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                مثال واقعی و فرمول مرتبط:
              </div>
              <div className="text-sm sm:text-base text-slate-900 dark:text-slate-100 overflow-x-auto">
                <LatexFormula latex={activeEntry.exampleLatex} displayMode />
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-5">
                <MathText text={activeEntry.exampleExplainFa} />
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
        <span>
          نمایش <strong className="text-slate-800 dark:text-slate-200 tabular-nums">{filteredEntries.length}</strong> مورد از{' '}
          <span className="tabular-nums">{MATH_GLOSSARY.length}</span> نماد
        </span>
        {onGoToLesson && (
          <button
            type="button"
            onClick={() => onGoToLesson('lesson-1-2')}
            className="inline-flex items-center gap-1.5 text-sky-700 dark:text-sky-400 font-medium hover:underline cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>رفتن به درس کسرها و نسبت‌ها</span>
          </button>
        )}
      </div>

      {filteredEntries.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-2">
          <Info className="w-8 h-8 text-slate-400 mx-auto" />
          <div className="font-bold text-slate-800 dark:text-slate-200">
            موردی با این جستجو پیدا نشد
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            واژه کوتاه‌تری جستجو کنید یا فیلتر دسته‌بندی را روی «همه نمادها و ثابت‌ها» بگذارید.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Comprehensive Table */}
          <div className="hidden md:block rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-600 dark:text-slate-400">
                    <th className="py-3.5 px-4 w-28 text-center">نماد</th>
                    <th className="py-3.5 px-4 w-44">نام و دسته</th>
                    <th className="py-3.5 px-4 w-36">تلفظ</th>
                    <th className="py-3.5 px-4 w-48">مقدار / یکا / نقش</th>
                    <th className="py-3.5 px-4">معنا، مثال لاتکس و نکته کلیدی</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                  {filteredEntries.map((entry) => {
                    const isSelected = activeEntry?.id === entry.id;
                    return (
                      <tr
                        key={entry.id}
                        onClick={() => setSelectedId(entry.id)}
                        className={`cursor-pointer transition-colors align-top ${
                          isSelected
                            ? 'bg-sky-50/70 dark:bg-sky-950/30'
                            : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/40'
                        }`}
                      >
                        <td className="py-4 px-4 text-center">
                          <div className="inline-flex items-center justify-center min-w-[56px] min-h-[44px] px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-base text-slate-900 dark:text-slate-100">
                            <LatexFormula latex={entry.symbolLatex} />
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-bold text-slate-900 dark:text-slate-100">
                            {entry.nameFa}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            {entry.nameEn}
                          </div>
                          <div className="text-[11px] text-sky-700 dark:text-sky-400 mt-1 font-medium">
                            {CATEGORY_BADGES[entry.category]}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-semibold text-slate-800 dark:text-slate-200">
                            {entry.pronunciationFa}
                          </div>
                          <div dir="ltr" className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5 text-right">
                            {entry.pronunciationPhonetic}
                          </div>
                        </td>
                        <td className="py-4 px-4 text-xs text-slate-700 dark:text-slate-300 leading-6">
                          <MathText text={entry.valueOrUnit} />
                        </td>
                        <td className="py-4 px-4 space-y-2">
                          <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-6">
                            <MathText text={entry.meaningFa} />
                          </p>
                          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 px-3 py-2 flex flex-wrap items-center justify-between gap-2">
                            <div className="text-slate-900 dark:text-slate-100">
                              <LatexFormula latex={entry.exampleLatex} />
                            </div>
                            <span className="text-xs text-slate-600 dark:text-slate-400">
                              <MathText text={entry.exampleExplainFa} />
                            </span>
                          </div>
                          <p className="text-[11px] text-amber-800 dark:text-amber-300 leading-5">
                            <span className="font-semibold">نکته کلیدی: </span>
                            <MathText text={entry.beginnerTip} />
                          </p>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Cards Layout (zero horizontal overflow) */}
          <div className="grid gap-3 md:hidden">
            {filteredEntries.map((entry) => {
              const isSelected = activeEntry?.id === entry.id;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setSelectedId(entry.id)}
                  className={`text-right rounded-2xl border p-4 space-y-2.5 transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-sky-500 dark:border-sky-400 bg-sky-50/60 dark:bg-sky-950/30'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="min-w-[52px] min-h-[44px] px-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 flex items-center justify-center text-lg text-slate-900 dark:text-slate-100 shrink-0">
                        <LatexFormula latex={entry.symbolLatex} />
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-sm text-slate-900 dark:text-slate-100">
                          {entry.nameFa}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {entry.nameEn} · تلفظ: {entry.pronunciationFa}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-sky-700 dark:text-sky-400 shrink-0">
                      {CATEGORY_BADGES[entry.category]}
                    </span>
                  </div>

                  <div className="text-xs text-slate-700 dark:text-slate-300 leading-6">
                    <MathText text={entry.meaningFa} />
                  </div>

                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">مقدار/یکا: </span>
                    <MathText text={entry.valueOrUnit} />
                  </div>

                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2 overflow-x-auto">
                    <LatexFormula latex={entry.exampleLatex} />
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}
    </main>
  );
};
