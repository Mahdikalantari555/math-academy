import React, { useMemo } from 'react';
import { parseMathSegments, renderKatexToHtml } from '../utils/latexEngine';

interface MathTextProps {
  text: string;
  className?: string;
  displayClassName?: string;
  asBlock?: boolean;
}

export const MathText: React.FC<MathTextProps> = ({
  text,
  className = '',
  displayClassName = '',
  asBlock = false,
}) => {
  const segments = useMemo(() => parseMathSegments(text), [text]);

  const content = useMemo(() => {
    return segments.map((seg, idx) => {
      if (seg.type === 'text') {
        return <React.Fragment key={idx}>{seg.content}</React.Fragment>;
      }

      if (seg.type === 'display-math') {
        const html = renderKatexToHtml(seg.content, { displayMode: true });
        return (
          <div
            key={idx}
            dir="ltr"
            className={`math-block my-2.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 text-slate-900 dark:text-slate-100 ${displayClassName}`}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      }

      const html = renderKatexToHtml(seg.content, { displayMode: false });
      return (
        <span
          key={idx}
          dir="ltr"
          className="math-inline text-slate-900 dark:text-slate-100"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    });
  }, [segments, displayClassName]);

  if (asBlock) {
    return <div className={className}>{content}</div>;
  }

  return <span className={className}>{content}</span>;
};

interface LatexFormulaProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

export const LatexFormula: React.FC<LatexFormulaProps> = ({
  latex,
  displayMode = false,
  className = '',
}) => {
  const html = useMemo(() => renderKatexToHtml(latex, { displayMode }), [latex, displayMode]);

  if (displayMode) {
    return (
      <div
        dir="ltr"
        className={`math-block ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      dir="ltr"
      className={`math-inline ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
