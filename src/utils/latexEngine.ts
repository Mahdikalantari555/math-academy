import katex from 'katex';
import { FormulaPartColor, FormulaPartSpec, GlossaryCategory, GlossaryEntry } from '../types/course';

export interface MathSegment {
  type: 'text' | 'inline-math' | 'display-math';
  content: string;
}

/**
 * Splits mixed Persian/English prose with `$...$` (inline) and `$$...$$` (display) LaTeX segments.
 * Escaped `\$` inside prose is unescaped to `$`.
 */
export function parseMathSegments(input: string): MathSegment[] {
  if (!input) return [];

  const segments: MathSegment[] = [];
  let textBuffer = '';
  let i = 0;

  const flushText = () => {
    if (textBuffer.length > 0) {
      segments.push({ type: 'text', content: textBuffer });
      textBuffer = '';
    }
  };

  while (i < input.length) {
    // Handle escaped \$
    if (input[i] === '\\' && input[i + 1] === '$') {
      textBuffer += '$';
      i += 2;
      continue;
    }

    // Handle display math $$...$$
    if (input[i] === '$' && input[i + 1] === '$') {
      const closeIdx = input.indexOf('$$', i + 2);
      if (closeIdx !== -1) {
        flushText();
        const mathContent = input.slice(i + 2, closeIdx).trim();
        if (mathContent.length > 0) {
          segments.push({ type: 'display-math', content: mathContent });
        }
        i = closeIdx + 2;
        continue;
      }
    }

    // Handle inline math $...$
    if (input[i] === '$') {
      let closeIdx = i + 1;
      while (closeIdx < input.length) {
        if (input[closeIdx] === '\\' && input[closeIdx + 1] === '$') {
          closeIdx += 2;
          continue;
        }
        if (input[closeIdx] === '$' && input[closeIdx + 1] !== '$') {
          break;
        }
        closeIdx += 1;
      }

      if (closeIdx < input.length && input[closeIdx] === '$') {
        flushText();
        const mathContent = input.slice(i + 1, closeIdx).trim();
        if (mathContent.length > 0) {
          segments.push({ type: 'inline-math', content: mathContent });
        }
        i = closeIdx + 1;
        continue;
      }
    }

    textBuffer += input[i];
    i += 1;
  }

  flushText();
  return segments;
}

/**
 * Extracts all balanced brace arguments for a marker sequence like `\fpart{partId}{innerLatex}`
 * and converts them into KaTeX `\htmlData{fma-part=partId}{\htmlClass{fma-token ...}{innerLatex}}`.
 */
export function extractFpartIds(latexTemplate: string): string[] {
  const ids: string[] = [];
  const marker = '\\fpart{';
  let idx = 0;

  while (idx < latexTemplate.length) {
    const start = latexTemplate.indexOf(marker, idx);
    if (start === -1) break;
    const idStart = start + marker.length;
    const idEnd = latexTemplate.indexOf('}', idStart);
    if (idEnd === -1) break;
    const partId = latexTemplate.slice(idStart, idEnd).trim();
    if (partId && !ids.includes(partId)) {
      ids.push(partId);
    }
    idx = idEnd + 1;
  }

  return ids;
}

function readBalancedGroup(src: string, openBraceIndex: number): { content: string; nextIndex: number } | null {
  if (src[openBraceIndex] !== '{') return null;
  let depth = 0;
  let i = openBraceIndex;
  while (i < src.length) {
    const ch = src[i];
    if (ch === '\\') {
      // Skip escaped character (e.g. \{ or \})
      i += 2;
      continue;
    }
    if (ch === '{') {
      depth += 1;
    } else if (ch === '}') {
      depth -= 1;
      if (depth === 0) {
        return {
          content: src.slice(openBraceIndex + 1, i),
          nextIndex: i + 1,
        };
      }
    }
    i += 1;
  }
  return null;
}

export function compileInteractiveLatex(
  latexTemplate: string,
  parts: FormulaPartSpec[],
  activePartId: string | null = null,
  hoveredPartId: string | null = null,
): string {
  const partMap = new Map<string, FormulaPartColor>();
  for (const part of parts) {
    partMap.set(part.id, part.color);
  }

  const transform = (src: string): string => {
    let out = '';
    let i = 0;
    const marker = '\\fpart{';

    while (i < src.length) {
      if (src.startsWith(marker, i)) {
        const idStart = i + marker.length;
        const idEnd = src.indexOf('}', idStart);
        if (idEnd !== -1) {
          const partId = src.slice(idStart, idEnd).trim();
          let nextPos = idEnd + 1;
          while (nextPos < src.length && /\s/.test(src[nextPos])) {
            nextPos += 1;
          }
          const group = readBalancedGroup(src, nextPos);
          if (group) {
            const innerCompiled = transform(group.content);
            const color = partMap.get(partId) ?? 'sky';
            const classes = ['fma-token', `fma-${color}`];
            if (activePartId === partId) {
              classes.push('fma-active');
            }
            if (hoveredPartId === partId) {
              classes.push('fma-hovered');
            }
            out += `\\htmlData{fma-part=${partId}}{\\htmlClass{${classes.join(' ')}}{${innerCompiled}}}`;
            i = group.nextIndex;
            continue;
          }
        }
      }

      out += src[i];
      i += 1;
    }

    return out;
  };

  return transform(latexTemplate);
}

export interface RenderKatexOptions {
  displayMode?: boolean;
  interactive?: boolean;
  throwOnError?: boolean;
}

export function renderKatexToHtml(latex: string, options: RenderKatexOptions = {}): string {
  const { displayMode = false, interactive = false, throwOnError = false } = options;

  return katex.renderToString(latex, {
    displayMode,
    throwOnError,
    strict: false,
    trust: interactive
      ? (context) => context.command === '\\htmlClass' || context.command === '\\htmlData'
      : false,
  });
}

export function filterGlossaryEntries(
  entries: GlossaryEntry[],
  query: string,
  category: GlossaryCategory | 'all',
): GlossaryEntry[] {
  const normalizedQuery = query.trim().toLowerCase();

  return entries.filter((entry) => {
    if (category !== 'all' && entry.category !== category) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    return (
      entry.nameFa.toLowerCase().includes(normalizedQuery) ||
      entry.nameEn.toLowerCase().includes(normalizedQuery) ||
      entry.pronunciationFa.toLowerCase().includes(normalizedQuery) ||
      entry.pronunciationPhonetic.toLowerCase().includes(normalizedQuery) ||
      entry.meaningFa.toLowerCase().includes(normalizedQuery) ||
      entry.symbolLatex.toLowerCase().includes(normalizedQuery) ||
      entry.valueOrUnit.toLowerCase().includes(normalizedQuery)
    );
  });
}
