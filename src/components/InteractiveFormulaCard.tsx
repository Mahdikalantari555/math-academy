import React, { useMemo, useState } from 'react';
import { BookMarked, MousePointerClick, RotateCcw } from 'lucide-react';
import { FormulaPartColor, InteractiveFormulaSpec } from '../types/course';
import { compileInteractiveLatex, renderKatexToHtml } from '../utils/latexEngine';
import { LatexFormula, MathText } from './MathText';

interface InteractiveFormulaCardProps {
  formula: InteractiveFormulaSpec;
  onOpenGlossary?: () => void;
}

const COLOR_CARD_STYLES: Record<
  FormulaPartColor,
  {
    dot: string;
    activeBorder: string;
    activeBg: string;
    badge: string;
  }
> = {
  sky: {
    dot: 'bg-sky-500',
    activeBorder: 'border-sky-500 dark:border-sky-400 ring-1 ring-sky-500/40',
    activeBg: 'bg-sky-50/90 dark:bg-sky-950/50',
    badge: 'text-sky-800 dark:text-sky-300 bg-sky-100/80 dark:bg-sky-900/60 border-sky-200 dark:border-sky-800',
  },
  emerald: {
    dot: 'bg-emerald-500',
    activeBorder: 'border-emerald-500 dark:border-emerald-400 ring-1 ring-emerald-500/40',
    activeBg: 'bg-emerald-50/90 dark:bg-emerald-950/50',
    badge: 'text-emerald-800 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-900/60 border-emerald-200 dark:border-emerald-800',
  },
  amber: {
    dot: 'bg-amber-500',
    activeBorder: 'border-amber-500 dark:border-amber-400 ring-1 ring-amber-500/40',
    activeBg: 'bg-amber-50/90 dark:bg-amber-950/50',
    badge: 'text-amber-800 dark:text-amber-300 bg-amber-100/80 dark:bg-amber-900/60 border-amber-200 dark:border-amber-800',
  },
  violet: {
    dot: 'bg-violet-500',
    activeBorder: 'border-violet-500 dark:border-violet-400 ring-1 ring-violet-500/40',
    activeBg: 'bg-violet-50/90 dark:bg-violet-950/50',
    badge: 'text-violet-800 dark:text-violet-300 bg-violet-100/80 dark:bg-violet-900/60 border-violet-200 dark:border-violet-800',
  },
  rose: {
    dot: 'bg-rose-500',
    activeBorder: 'border-rose-500 dark:border-rose-400 ring-1 ring-rose-500/40',
    activeBg: 'bg-rose-50/90 dark:bg-rose-950/50',
    badge: 'text-rose-800 dark:text-rose-300 bg-rose-100/80 dark:bg-rose-900/60 border-rose-200 dark:border-rose-800',
  },
  indigo: {
    dot: 'bg-indigo-500',
    activeBorder: 'border-indigo-500 dark:border-indigo-400 ring-1 ring-indigo-500/40',
    activeBg: 'bg-indigo-50/90 dark:bg-indigo-950/50',
    badge: 'text-indigo-800 dark:text-indigo-300 bg-indigo-100/80 dark:bg-indigo-900/60 border-indigo-200 dark:border-indigo-800',
  },
};

export const InteractiveFormulaCard: React.FC<InteractiveFormulaCardProps> = ({
  formula,
  onOpenGlossary,
}) => {
  const [activePartId, setActivePartId] = useState<string | null>(
    formula.parts[0]?.id ?? null,
  );
  const [hoveredPartId, setHoveredPartId] = useState<string | null>(null);

  const compiledLatex = useMemo(
    () =>
      compileInteractiveLatex(
        formula.latexTemplate,
        formula.parts,
        activePartId,
        hoveredPartId,
      ),
    [formula.latexTemplate, formula.parts, activePartId, hoveredPartId],
  );

  const html = useMemo(
    () =>
      renderKatexToHtml(compiledLatex, {
        displayMode: true,
        interactive: true,
      }),
    [compiledLatex],
  );

  const activePart = formula.parts.find((p) => p.id === activePartId) ?? null;

  const extractPartIdFromEvent = (target: EventTarget | null): string | null => {
    if (!(target instanceof HTMLElement)) return null;
    const tokenEl = target.closest('[data-fma-part]') as HTMLElement | null;
    return tokenEl?.dataset.fmaPart ?? null;
  };

  const handleFormulaClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const clickedId = extractPartIdFromEvent(e.target);
    if (!clickedId) return;
    setActivePartId((prev) => (prev === clickedId ? null : clickedId));
  };

  const handleFormulaMouseOver = (e: React.MouseEvent<HTMLDivElement>) => {
    const hoveredId = extractPartIdFromEvent(e.target);
    setHoveredPartId(hoveredId);
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100">
            <MathText text={formula.titleFa} />
          </h4>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 leading-6">
            <MathText text={formula.contextFa} />
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {activePartId && (
            <button
              type="button"
              onClick={() => setActivePartId(null)}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>پاک کردن انتخاب</span>
            </button>
          )}
          {onOpenGlossary && (
            <button
              type="button"
              onClick={onOpenGlossary}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 py-1.5 rounded-lg border border-sky-200 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/40 text-xs font-medium text-sky-800 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900/60 transition-colors cursor-pointer"
            >
              <BookMarked className="w-3.5 h-3.5" />
              <span>جدول جامع نمادها</span>
            </button>
          )}
        </div>
      </div>

      {/* Rendered Interactive KaTeX Formula */}
      <div
        className={`fma-interactive-root rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/80 px-3 py-4 sm:px-5 sm:py-5 ${
          activePartId ? 'fma-dimmed' : ''
        }`}
      >
        <div className="flex items-center justify-between gap-2 mb-2 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <MousePointerClick className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0" />
            <span>روی هر بخش از فرمول کلیک کنید تا همان بخش در فرمول و توضیحش در پایین هایلایت شود:</span>
          </span>
          {activePart && (
            <span
              className={`hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border font-medium ${
                COLOR_CARD_STYLES[activePart.color].badge
              }`}
            >
              <span>بخش فعال:</span>
              <MathText text={activePart.titleFa} />
            </span>
          )}
        </div>

        <div
          dir="ltr"
          onClick={handleFormulaClick}
          onMouseOver={handleFormulaMouseOver}
          onMouseLeave={() => setHoveredPartId(null)}
          className="math-block math-interactive text-lg sm:text-2xl text-slate-900 dark:text-slate-100 select-none text-center"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>

      {/* Parts Breakdown List Directly Below Formula */}
      <div className="space-y-2">
        <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
          کالبدشکافی اجزای فرمول (با کلیک روی هر کارت یا جز داخل فرمول، جفت آن روشن می‌شود):
        </div>
        <div className="grid sm:grid-cols-2 gap-2.5">
          {formula.parts.map((part) => {
            const isSelected = activePartId === part.id;
            const isHovered = hoveredPartId === part.id;
            const style = COLOR_CARD_STYLES[part.color];

            return (
              <button
                key={part.id}
                type="button"
                aria-pressed={isSelected}
                data-formula-part-card={part.id}
                onClick={() => setActivePartId((prev) => (prev === part.id ? null : part.id))}
                onMouseEnter={() => setHoveredPartId(part.id)}
                onMouseLeave={() => setHoveredPartId(null)}
                className={`text-right rounded-xl border p-3 sm:p-3.5 transition-all cursor-pointer flex flex-col gap-1.5 ${
                  isSelected
                    ? `${style.activeBorder} ${style.activeBg}`
                    : isHovered
                      ? 'border-slate-400 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/70'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/50 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2 w-full">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${style.dot}`} />
                    <span className="px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm shrink-0">
                      <LatexFormula latex={part.symbolLatex} />
                    </span>
                    <span className="font-bold text-xs sm:text-sm text-slate-900 dark:text-slate-100 leading-snug">
                      <MathText text={part.titleFa} />
                    </span>
                  </div>

                  {isSelected ? (
                    <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border shrink-0 ${style.badge}`}>
                      انتخاب‌شده در فرمول ↑
                    </span>
                  ) : (
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                      <MathText text={part.roleFa} />
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-6">
                  <MathText text={part.meaningFa} />
                </p>

                {part.physicsNote && (
                  <p className="text-[11px] sm:text-xs text-sky-800 dark:text-sky-300 leading-5">
                    <span className="font-semibold">نکته فیزیکی: </span>
                    <MathText text={part.physicsNote} />
                  </p>
                )}

                {part.exampleLatex && (
                  <div className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 pt-1 border-t border-slate-200/70 dark:border-slate-800/70 flex items-center gap-2">
                    <span className="font-semibold shrink-0">مثال:</span>
                    <LatexFormula latex={part.exampleLatex} />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
