import test from 'node:test';
import assert from 'node:assert/strict';
import { DIAGNOSTIC_QUESTIONS } from '../data/mathDiagnostic';
import { MATH_GLOSSARY } from '../data/mathGlossary';
import { MATH_LESSONS } from '../data/mathLessons';
import { MATH_STAGES } from '../data/mathRoadmap';
import { LAB_INTERACTIVE_FORMULAS, LESSON_INTERACTIVE_FORMULAS } from '../data/lessonFormulas';
import {
  compileInteractiveLatex,
  extractFpartIds,
  filterGlossaryEntries,
  parseMathSegments,
  renderKatexToHtml,
} from './latexEngine';

function assertAllMathSegmentsValid(text: string, label: string) {
  const segments = parseMathSegments(text);
  for (const seg of segments) {
    if (seg.type === 'inline-math' || seg.type === 'display-math') {
      const html = renderKatexToHtml(seg.content, {
        displayMode: seg.type === 'display-math',
        throwOnError: true,
      });
      assert.ok(html.includes('katex'), `Expected KaTeX output in ${label}: ${seg.content}`);
    }
  }
}

test('parseMathSegments handles inline, display, escaped dollar, and mixed Persian RTL text', () => {
  const mixed =
    'قیمت برابر \\$5 و کسر $\\frac{a}{b}$ و فرمول نمایشی $$\\int_0^1 x^2\\,dx = \\frac{1}{3}$$ است.';
  const segments = parseMathSegments(mixed);

  assert.equal(segments.length, 5);
  assert.deepEqual(segments[0], { type: 'text', content: 'قیمت برابر $5 و کسر ' });
  assert.deepEqual(segments[1], { type: 'inline-math', content: '\\frac{a}{b}' });
  assert.deepEqual(segments[2], { type: 'text', content: ' و فرمول نمایشی ' });
  assert.deepEqual(segments[3], {
    type: 'display-math',
    content: '\\int_0^1 x^2\\,dx = \\frac{1}{3}',
  });
  assert.deepEqual(segments[4], { type: 'text', content: ' است.' });
});

test('compileInteractiveLatex compiles stacked fractions and nested tokens into clickable KaTeX HTML', () => {
  const spec = LESSON_INTERACTIVE_FORMULAS['lesson-1-2'][0];
  const compiled = compileInteractiveLatex(spec.latexTemplate, spec.parts, 'num1', 'den1');
  const html = renderKatexToHtml(compiled, {
    displayMode: true,
    interactive: true,
    throwOnError: true,
  });

  assert.ok(html.includes('mfrac'), 'Stacked fraction (.mfrac) should render for fractional formulas');
  assert.ok(html.includes('data-fma-part="num1"'));
  assert.ok(html.includes('data-fma-part="den1"'));
  assert.ok(html.includes('fma-active'));
  assert.ok(html.includes('fma-hovered'));
});

test('every lesson (21/21) and every lab tab (5/5) has valid interactive formulas with matching part definitions', () => {
  for (const lesson of MATH_LESSONS) {
    assert.ok(
      lesson.interactiveFormulas && lesson.interactiveFormulas.length >= 1,
      `Lesson ${lesson.id} is missing interactiveFormulas`,
    );

    for (const formula of lesson.interactiveFormulas) {
      const templateIds = extractFpartIds(formula.latexTemplate);
      const partIds = formula.parts.map((p) => p.id);

      assert.ok(templateIds.length >= 2, `Formula ${formula.id} should have >=2 clickable parts`);
      for (const tid of templateIds) {
        assert.ok(
          partIds.includes(tid),
          `Formula ${formula.id} template references unknown part "${tid}"`,
        );
      }
      for (const pid of partIds) {
        assert.ok(
          templateIds.includes(pid),
          `Formula ${formula.id} part "${pid}" is never used in template`,
        );
      }

      const compiled = compileInteractiveLatex(formula.latexTemplate, formula.parts, partIds[0], null);
      const html = renderKatexToHtml(compiled, {
        displayMode: true,
        interactive: true,
        throwOnError: true,
      });
      assert.ok(html.includes('katex'), `Interactive formula ${formula.id} failed to render`);

      assertAllMathSegmentsValid(formula.titleFa, `${formula.id}.titleFa`);
      assertAllMathSegmentsValid(formula.contextFa, `${formula.id}.contextFa`);
      for (const part of formula.parts) {
        renderKatexToHtml(part.symbolLatex, { throwOnError: true });
        if (part.exampleLatex) {
          renderKatexToHtml(part.exampleLatex, { throwOnError: true });
        }
        assertAllMathSegmentsValid(part.titleFa, `${formula.id}.${part.id}.titleFa`);
        assertAllMathSegmentsValid(part.roleFa, `${formula.id}.${part.id}.roleFa`);
        assertAllMathSegmentsValid(part.meaningFa, `${formula.id}.${part.id}.meaningFa`);
        if (part.physicsNote) {
          assertAllMathSegmentsValid(part.physicsNote, `${formula.id}.${part.id}.physicsNote`);
        }
      }
    }
  }

  for (const [tabKey, formula] of Object.entries(LAB_INTERACTIVE_FORMULAS)) {
    const templateIds = extractFpartIds(formula.latexTemplate);
    const partIds = formula.parts.map((p) => p.id);
    assert.deepEqual([...new Set(templateIds)].sort(), [...new Set(partIds)].sort());
    const compiled = compileInteractiveLatex(formula.latexTemplate, formula.parts, partIds[0], null);
    const html = renderKatexToHtml(compiled, {
      displayMode: true,
      interactive: true,
      throwOnError: true,
    });
    assert.ok(html.includes(`data-fma-part="${partIds[0]}"`), `Lab ${tabKey} missing part data attr`);
    for (const part of formula.parts) {
      renderKatexToHtml(part.symbolLatex, { throwOnError: true });
      assertAllMathSegmentsValid(part.titleFa, `lab.${tabKey}.${part.id}.titleFa`);
      assertAllMathSegmentsValid(part.roleFa, `lab.${tabKey}.${part.id}.roleFa`);
      assertAllMathSegmentsValid(part.meaningFa, `lab.${tabKey}.${part.id}.meaningFa`);
    }
  }
});

test('all KaTeX math segments across all 21 lessons, roadmap stages, and diagnostic questions parse strictly without errors', () => {
  for (const stage of MATH_STAGES) {
    assertAllMathSegmentsValid(stage.overview, `${stage.id}.overview`);
    for (const topic of stage.topics) {
      assertAllMathSegmentsValid(topic.titleFa, `${topic.id}.titleFa`);
      assertAllMathSegmentsValid(topic.summary, `${topic.id}.summary`);
    }
  }

  for (const q of DIAGNOSTIC_QUESTIONS) {
    assertAllMathSegmentsValid(q.prompt, `${q.id}.prompt`);
    assertAllMathSegmentsValid(q.diagnosticNote, `${q.id}.diagnosticNote`);
    q.options.forEach((opt, i) => assertAllMathSegmentsValid(opt, `${q.id}.opt[${i}]`));
  }

  for (const lesson of MATH_LESSONS) {
    assertAllMathSegmentsValid(lesson.conceptualFoundation.intuition, `${lesson.id}.intuition`);
    lesson.conceptualFoundation.misconceptions.forEach((m, i) =>
      assertAllMathSegmentsValid(m, `${lesson.id}.misconception[${i}]`),
    );
    lesson.prerequisites.requiredConcepts.forEach((r, i) =>
      assertAllMathSegmentsValid(r, `${lesson.id}.req[${i}]`),
    );
    assertAllMathSegmentsValid(lesson.prerequisites.readinessCheck, `${lesson.id}.readinessCheck`);
    assertAllMathSegmentsValid(lesson.formalDefinition.statement, `${lesson.id}.formalStatement`);
    lesson.formalDefinition.notationTable.forEach((row, i) => {
      assertAllMathSegmentsValid(row.symbol, `${lesson.id}.notation[${i}].symbol`);
      assertAllMathSegmentsValid(row.meaning, `${lesson.id}.notation[${i}].meaning`);
    });
    assertAllMathSegmentsValid(lesson.mathematicalDerivation.title, `${lesson.id}.deriv.title`);
    lesson.mathematicalDerivation.steps.forEach((s, i) =>
      assertAllMathSegmentsValid(s, `${lesson.id}.deriv.step[${i}]`),
    );
    assertAllMathSegmentsValid(lesson.proof.theoremTitle, `${lesson.id}.proof.title`);
    assertAllMathSegmentsValid(lesson.proof.theoremStatement, `${lesson.id}.proof.statement`);
    lesson.proof.proofSteps.forEach((s, i) =>
      assertAllMathSegmentsValid(s, `${lesson.id}.proof.step[${i}]`),
    );
    lesson.workedExamples.forEach((ex, i) => {
      assertAllMathSegmentsValid(ex.problem, `${lesson.id}.ex[${i}].problem`);
      assertAllMathSegmentsValid(ex.finalAnswer, `${lesson.id}.ex[${i}].finalAnswer`);
      ex.solutionSteps.forEach((st, j) =>
        assertAllMathSegmentsValid(st, `${lesson.id}.ex[${i}].step[${j}]`),
      );
    });
    assertAllMathSegmentsValid(lesson.problemSolving.challengeProblem, `${lesson.id}.challenge`);
    assertAllMathSegmentsValid(lesson.problemSolving.challengeApproach, `${lesson.id}.approach`);
    lesson.connections.forEach((c, i) => {
      assertAllMathSegmentsValid(c.targetBranch, `${lesson.id}.conn[${i}].branch`);
      assertAllMathSegmentsValid(c.explanation, `${lesson.id}.conn[${i}].exp`);
    });
    lesson.exercises.forEach((ex, i) => {
      assertAllMathSegmentsValid(ex.prompt, `${lesson.id}.exercise[${i}].prompt`);
      assertAllMathSegmentsValid(ex.hint, `${lesson.id}.exercise[${i}].hint`);
      assertAllMathSegmentsValid(ex.solution, `${lesson.id}.exercise[${i}].solution`);
    });
    lesson.retrievalPractice.prompts.forEach((p, i) =>
      assertAllMathSegmentsValid(p, `${lesson.id}.retrieval[${i}]`),
    );
    assertAllMathSegmentsValid(lesson.retrievalPractice.srsPrompt, `${lesson.id}.srsPrompt`);
    assertAllMathSegmentsValid(lesson.retrievalPractice.srsAnswer, `${lesson.id}.srsAnswer`);
    lesson.masteryQuiz.forEach((q, i) => {
      assertAllMathSegmentsValid(q.conceptTag, `${lesson.id}.quiz[${i}].tag`);
      assertAllMathSegmentsValid(q.prompt, `${lesson.id}.quiz[${i}].prompt`);
      assertAllMathSegmentsValid(q.explanation, `${lesson.id}.quiz[${i}].exp`);
      q.options.forEach((o, j) => assertAllMathSegmentsValid(o, `${lesson.id}.quiz[${i}].opt[${j}]`));
    });
    lesson.acquiredSkills.forEach((sk, i) =>
      assertAllMathSegmentsValid(sk, `${lesson.id}.skill[${i}]`),
    );
  }
});

test('MATH_GLOSSARY covers all categories, renders strictly in KaTeX, and filters cleanly', () => {
  assert.ok(MATH_GLOSSARY.length >= 35, 'Glossary should provide a thorough encyclopedia');

  const categories = new Set(MATH_GLOSSARY.map((g) => g.category));
  assert.deepEqual(
    [...categories].sort(),
    ['algebra_fractions', 'calculus_vectors', 'constants', 'greek', 'linear_quantum', 'sets_logic'],
  );

  for (const entry of MATH_GLOSSARY) {
    renderKatexToHtml(entry.symbolLatex, { throwOnError: true });
    renderKatexToHtml(entry.exampleLatex, { displayMode: true, throwOnError: true });
    assertAllMathSegmentsValid(entry.valueOrUnit, `${entry.id}.valueOrUnit`);
    assertAllMathSegmentsValid(entry.meaningFa, `${entry.id}.meaningFa`);
    assertAllMathSegmentsValid(entry.exampleExplainFa, `${entry.id}.exampleExplainFa`);
    assertAllMathSegmentsValid(entry.beginnerTip, `${entry.id}.beginnerTip`);
  }

  const planckResults = filterGlossaryEntries(MATH_GLOSSARY, 'پلانک', 'all');
  assert.ok(planckResults.some((e) => e.symbolLatex.includes('\\hbar') || e.symbolLatex === 'h'));

  const greekAlpha = filterGlossaryEntries(MATH_GLOSSARY, 'alpha', 'greek');
  assert.equal(greekAlpha.length >= 1, true);
  assert.equal(greekAlpha[0].nameFa.includes('آلفا'), true);
});
