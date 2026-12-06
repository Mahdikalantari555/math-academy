import React, { useState } from 'react';
import { Check, Copy, GitBranch, Grid, Percent, Ruler, Smartphone, TrendingUp } from 'lucide-react';
import { MathLabTab } from '../types/course';
import {
  analyzeMatrix2x2,
  CalculusFunctionId,
  computeBayesPosterior,
  computeNumericalDerivativeAndRiemann,
  generateGitHubActionsWorkflow,
  generateGitHubPagesViteConfig,
} from '../utils/mathEngine';

interface MathLabProps {
  initialTab?: MathLabTab;
}

const LAB_TABS: { id: MathLabTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'foundations', label: 'حساب و کسرها', icon: Ruler },
  { id: 'calculus', label: 'مشتق و انتگرال ریمان', icon: TrendingUp },
  { id: 'linear', label: 'تبدیل ماتریسی ۲×۲', icon: Grid },
  { id: 'probability', label: 'قضیه بیز و احتمال', icon: Percent },
  { id: 'deploy', label: 'موبایل PWA و گیت‌هاب', icon: GitBranch },
];

export const MathLab: React.FC<MathLabProps> = ({ initialTab = 'foundations' }) => {
  const [activeTab, setActiveTab] = useState<MathLabTab>(initialTab);

  // Foundations state
  const [fracA, setFracA] = useState(2);
  const [fracB, setFracB] = useState(3);
  const [scaleK, setScaleK] = useState(2);
  const [baseN, setBaseN] = useState(2);
  const [expP, setExpP] = useState(3);

  // Calculus state
  const [fnId, setFnId] = useState<CalculusFunctionId>('square');
  const [x0, setX0] = useState(1.2);
  const [hVal, setHVal] = useState(0.8);
  const [riemannN, setRiemannN] = useState(8);

  // Linear Algebra 2x2 Matrix state
  const [matA, setMatA] = useState(1.5);
  const [matB, setMatB] = useState(0.5);
  const [matC, setMatC] = useState(0.2);
  const [matD, setMatD] = useState(1.2);

  // Bayes state (percentages)
  const [priorPct, setPriorPct] = useState(1);
  const [sensPct, setSensPct] = useState(95);
  const [fprPct, setFprPct] = useState(5);

  // Deploy / PWA state
  const [repoName, setRepoName] = useState('master-math-academy');
  const [branchName, setBranchName] = useState('main');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  // Pure computations
  const calcRes = computeNumericalDerivativeAndRiemann(fnId, x0, hVal, -0.5, 2.5, riemannN);
  const matRes = analyzeMatrix2x2(matA, matB, matC, matD);
  const bayesRes = computeBayesPosterior(priorPct / 100, sensPct / 100, fprPct / 100);

  // SVG Coordinate mapper for Calculus Plot (-2.5..3.5 -> 0..520, -1..6 -> 280..20)
  const mapCalcX = (x: number) => ((x + 2.5) / 6.0) * 480 + 20;
  const mapCalcY = (y: number) => 270 - ((y + 0.5) / 6.5) * 240;

  const curvePath = calcRes.curvePoints
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${mapCalcX(pt.x).toFixed(1)} ${mapCalcY(pt.y).toFixed(1)}`)
    .join(' ');

  const secantX1 = x0 - 1.2;
  const secantX2 = x0 + hVal + 1.2;
  const secantY1 = calcRes.fValue + calcRes.secantSlope * (secantX1 - x0);
  const secantY2 = calcRes.fValue + calcRes.secantSlope * (secantX2 - x0);

  const tangentY1 = calcRes.fValue + calcRes.exactDerivative * (secantX1 - x0);
  const tangentY2 = calcRes.fValue + calcRes.exactDerivative * (secantX2 - x0);

  // SVG mapper for Linear Algebra (-3..3 -> 0..360)
  const mapMatX = (x: number) => 180 + x * 48;
  const mapMatY = (y: number) => 180 - y * 48;
  const circlePath = matRes.unitCirclePoints
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${mapMatX(p.x).toFixed(1)} ${mapMatY(p.y).toFixed(1)}`)
    .join(' ') + ' Z';
  const ellipsePath = matRes.unitCirclePoints
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${mapMatX(p.tx).toFixed(1)} ${mapMatY(p.ty).toFixed(1)}`)
    .join(' ') + ' Z';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            آزمایشگاه تعاملی ریاضیات
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            شهود هندسی و عددی مفاهیم را مستقیماً با تغییر پارامترها ببینید و فرمول‌ها را آزمایش کنید.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="ابزارهای آزمایشگاه ریاضی"
          className="inline-flex shrink-0 overflow-x-auto max-w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 p-1 gap-1"
        >
          {LAB_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-slate-800 text-sky-700 dark:text-sky-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: Foundations */}
      {activeTab === 'foundations' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                هم‌ارزی کسرها و تناسب هندسی (درس ۱.۲)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                چرا ضرب صورت و مخرج در یک عدد غیرصفر k مقدار کسر را تغییر نمی‌دهد؟ چون بخش‌های کوچک‌تر ولی با همان نسبت کل را برمی‌داریم.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <label className="space-y-1">
                <span className="text-xs text-slate-600 dark:text-slate-400">صورت (a): {fracA}</span>
                <input
                  type="range"
                  min={1}
                  max={fracB}
                  value={fracA}
                  onChange={(e) => setFracA(Number(e.target.value))}
                  className="w-full accent-sky-600"
                />
              </label>
              <label className="space-y-1">
                <span className="text-xs text-slate-600 dark:text-slate-400">مخرج (b): {fracB}</span>
                <input
                  type="range"
                  min={2}
                  max={8}
                  value={fracB}
                  onChange={(e) => {
                    const nextB = Number(e.target.value);
                    setFracB(nextB);
                    if (fracA > nextB) setFracA(nextB);
                  }}
                  className="w-full accent-sky-600"
                />
              </label>
              <label className="space-y-1">
                <span className="text-xs text-slate-600 dark:text-slate-400">ضریب تقسیم‌بندی (k): {scaleK}</span>
                <input
                  type="range"
                  min={1}
                  max={4}
                  value={scaleK}
                  onChange={(e) => setScaleK(Number(e.target.value))}
                  className="w-full accent-amber-600"
                />
              </label>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <div className="flex justify-between text-xs font-mono mb-1" dir="ltr">
                  <span>Original: {fracA}/{fracB}</span>
                  <span>{((fracA / fracB) * 100).toFixed(1)}%</span>
                </div>
                <div className="grid gap-1 h-9" style={{ gridTemplateColumns: `repeat(${fracB}, minmax(0, 1fr))` }}>
                  {Array.from({ length: fracB }).map((_, i) => (
                    <div
                      key={i}
                      className={`rounded-md border ${
                        i < fracA
                          ? 'bg-sky-600 border-sky-700'
                          : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-1" dir="ltr">
                  <span>Scaled (×{scaleK}): {fracA * scaleK}/{fracB * scaleK}</span>
                  <span>{(((fracA * scaleK) / (fracB * scaleK)) * 100).toFixed(1)}%</span>
                </div>
                <div
                  className="grid gap-0.5 h-9"
                  style={{ gridTemplateColumns: `repeat(${fracB * scaleK}, minmax(0, 1fr))` }}
                >
                  {Array.from({ length: fracB * scaleK }).map((_, i) => (
                    <div
                      key={i}
                      className={`rounded-sm border ${
                        i < fracA * scaleK
                          ? 'bg-amber-500 border-amber-600'
                          : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                قانون توان‌های صحیح، صفر و منفی (درس ۱.۳)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                ببینید چگونه با کم کردن یک واحد از توان، مقدار همواره بر پایه تقسیم می‌شود (نه تفریق).
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <label className="space-y-1">
                <span className="text-xs text-slate-600 dark:text-slate-400">پایه (a): {baseN}</span>
                <input
                  type="range"
                  min={2}
                  max={5}
                  value={baseN}
                  onChange={(e) => setBaseN(Number(e.target.value))}
                  className="w-full accent-sky-600"
                />
              </label>
              <label className="space-y-1">
                <span className="text-xs text-slate-600 dark:text-slate-400">توان برجسته (n): {expP}</span>
                <input
                  type="range"
                  min={-2}
                  max={4}
                  value={expP}
                  onChange={(e) => setExpP(Number(e.target.value))}
                  className="w-full accent-sky-600"
                />
              </label>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left font-mono" dir="ltr">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500">
                    <th className="py-2 px-2">Expression</th>
                    <th className="py-2 px-2">Structural Meaning</th>
                    <th className="py-2 px-2 text-right">Exact Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {[3, 2, 1, 0, -1, -2].map((p) => {
                    const val = Math.pow(baseN, p);
                    const active = p === expP;
                    return (
                      <tr
                        key={p}
                        className={active ? 'bg-sky-50 dark:bg-sky-950/50 font-semibold text-sky-900 dark:text-sky-200' : ''}
                      >
                        <td className="py-2 px-2">{baseN}^{p}</td>
                        <td className="py-2 px-2 text-xs text-slate-500 dark:text-slate-400">
                          {p > 0 ? `× ${baseN}` : p === 0 ? `${baseN}¹ ÷ ${baseN}` : `1 / ${baseN}^${Math.abs(p)}`}
                        </td>
                        <td className="py-2 px-2 text-right tabular-nums">
                          {p >= 0 ? val : `1/${Math.pow(baseN, -p)} (${val.toFixed(4)})`}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: Calculus */}
      {activeTab === 'calculus' && (
        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-6">
          <aside className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                کنترل‌های مشتق و انتگرال ریمان
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                پله h را به صفر نزدیک کنید تا خط قاطع (نارنجی) روی خط مماس (سبز) بنشیند.
              </p>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">انتخاب تابع f(x):</span>
              <div className="grid grid-cols-2 gap-2 font-mono text-xs" dir="ltr">
                {(
                  [
                    { id: 'square', label: '0.5 x²' },
                    { id: 'sin', label: 'sin(x) + 1.5' },
                    { id: 'exp', label: 'e^(0.5x)' },
                    { id: 'cubic', label: '0.25x³ - 0.75x + 1.5' },
                  ] as { id: CalculusFunctionId; label: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFnId(item.id)}
                    className={`min-h-[40px] px-2 py-1.5 rounded-xl border text-center cursor-pointer transition-colors ${
                      fnId === item.id
                        ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/50 text-sky-900 dark:text-sky-200 font-semibold'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="block space-y-1">
              <span className="flex justify-between text-xs text-slate-700 dark:text-slate-300">
                <span>نقطه بررسی (x₀)</span>
                <span className="font-mono tabular-nums" dir="ltr">{x0.toFixed(2)}</span>
              </span>
              <input
                type="range"
                min={-1.5}
                max={2.2}
                step={0.1}
                value={x0}
                onChange={(e) => setX0(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
            </label>

            <label className="block space-y-1">
              <span className="flex justify-between text-xs text-slate-700 dark:text-slate-300">
                <span>گام تفاضل (h)</span>
                <span className="font-mono tabular-nums" dir="ltr">{hVal.toFixed(3)}</span>
              </span>
              <input
                type="range"
                min={0.01}
                max={1.5}
                step={0.01}
                value={hVal}
                onChange={(e) => setHVal(Number(e.target.value))}
                className="w-full accent-amber-600"
              />
            </label>

            <label className="block space-y-1">
              <span className="flex justify-between text-xs text-slate-700 dark:text-slate-300">
                <span>تعداد مستطیل‌های ریمان روی [-0.5, 2.5]</span>
                <span className="font-mono tabular-nums">{riemannN}</span>
              </span>
              <input
                type="range"
                min={2}
                max={40}
                step={1}
                value={riemannN}
                onChange={(e) => setRiemannN(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </label>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 space-y-2 text-xs font-mono" dir="ltr">
              <div className="flex justify-between">
                <span className="text-slate-500">Exact f&apos;(x₀):</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  {calcRes.exactDerivative.toFixed(4)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Secant slope (h={hVal.toFixed(2)}):</span>
                <span className="font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                  {calcRes.secantSlope.toFixed(4)}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <span className="text-slate-500">|Error|:</span>
                <span className="tabular-nums">{calcRes.derivativeError.toFixed(4)}</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-slate-500">Riemann Midpoint:</span>
                <span className="font-bold text-sky-600 dark:text-sky-400 tabular-nums">
                  {calcRes.riemannMid.toFixed(4)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Exact Integral ∫:</span>
                <span className="font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                  {calcRes.exactIntegral.toFixed(4)}
                </span>
              </div>
            </div>
          </aside>

          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs text-slate-600 dark:text-slate-400">
              <span>نمودار زنده تابع، مستطیل‌های ریمان، خط قاطع و خط مماس</span>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" /> مماس دقیق</span>
                <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-amber-500 inline-block" /> خط قاطع</span>
                <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-sky-500/40 inline-block" /> ریمان</span>
              </div>
            </div>

            <div className="w-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
              <svg viewBox="0 0 520 300" className="w-full h-auto block" role="img" aria-label="نمودار تابع، خط مماس، خط قاطع و مستطیل‌های ریمان">
                {/* Axes */}
                <line x1={mapCalcX(-2.5)} y1={mapCalcY(0)} x2={mapCalcX(3.5)} y2={mapCalcY(0)} stroke="#94a3b8" strokeWidth="1" />
                <line x1={mapCalcX(0)} y1={15} x2={mapCalcX(0)} y2={285} stroke="#94a3b8" strokeWidth="1" />

                {/* Riemann Rectangles */}
                {calcRes.rectangles.map((rect, idx) => {
                  const xPx = mapCalcX(rect.x);
                  const wPx = mapCalcX(rect.x + rect.width) - xPx;
                  const yTop = mapCalcY(Math.max(0, rect.height));
                  const yBase = mapCalcY(0);
                  return (
                    <rect
                      key={idx}
                      x={xPx}
                      y={yTop}
                      width={Math.max(1, wPx - 1)}
                      height={Math.max(0, yBase - yTop)}
                      fill="rgba(14, 165, 233, 0.22)"
                      stroke="rgba(14, 165, 233, 0.65)"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* Function Curve */}
                <path d={curvePath} fill="none" stroke="#0284c7" strokeWidth="2.5" />

                {/* Exact Tangent Line */}
                <line
                  x1={mapCalcX(secantX1)}
                  y1={mapCalcY(tangentY1)}
                  x2={mapCalcX(secantX2)}
                  y2={mapCalcY(tangentY2)}
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />

                {/* Secant Line */}
                <line
                  x1={mapCalcX(secantX1)}
                  y1={mapCalcY(secantY1)}
                  x2={mapCalcX(secantX2)}
                  y2={mapCalcY(secantY2)}
                  stroke="#f59e0b"
                  strokeWidth="2"
                />

                {/* Points x0 and x0 + h */}
                <circle cx={mapCalcX(x0)} cy={mapCalcY(calcRes.fValue)} r="5" fill="#10b981" />
                <circle
                  cx={mapCalcX(x0 + hVal)}
                  cy={mapCalcY(calcRes.fValue + calcRes.secantSlope * hVal)}
                  r="4.5"
                  fill="#f59e0b"
                />
              </svg>
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: Linear Algebra 2x2 */}
      {activeTab === 'linear' && (
        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-6">
          <aside className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                ماتریس تبدیل خطی A (درس ۴.۱ و ۴.۲)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                ستون اول تصویر بردار پایه î و ستون دوم تصویر ĵ است؛ دترمینان ضریب تغییر مساحت را نشان می‌دهد.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 font-mono text-xs" dir="ltr">
              <label className="space-y-1 rounded-xl border border-slate-200 dark:border-slate-800 p-2.5">
                <span className="flex justify-between"><span>a₁₁</span><span>{matA.toFixed(1)}</span></span>
                <input type="range" min={-2} max={2.5} step={0.1} value={matA} onChange={(e) => setMatA(Number(e.target.value))} className="w-full accent-sky-600" />
              </label>
              <label className="space-y-1 rounded-xl border border-slate-200 dark:border-slate-800 p-2.5">
                <span className="flex justify-between"><span>a₁₂</span><span>{matB.toFixed(1)}</span></span>
                <input type="range" min={-2} max={2.5} step={0.1} value={matB} onChange={(e) => setMatB(Number(e.target.value))} className="w-full accent-amber-600" />
              </label>
              <label className="space-y-1 rounded-xl border border-slate-200 dark:border-slate-800 p-2.5">
                <span className="flex justify-between"><span>a₂₁</span><span>{matC.toFixed(1)}</span></span>
                <input type="range" min={-2} max={2.5} step={0.1} value={matC} onChange={(e) => setMatC(Number(e.target.value))} className="w-full accent-sky-600" />
              </label>
              <label className="space-y-1 rounded-xl border border-slate-200 dark:border-slate-800 p-2.5">
                <span className="flex justify-between"><span>a₂₂</span><span>{matD.toFixed(1)}</span></span>
                <input type="range" min={-2} max={2.5} step={0.1} value={matD} onChange={(e) => setMatD(Number(e.target.value))} className="w-full accent-amber-600" />
              </label>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => { setMatA(1.5); setMatB(0.5); setMatC(0.2); setMatD(1.2); }}
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                متقارن کششی
              </button>
              <button
                type="button"
                onClick={() => { setMatA(0); setMatB(-1); setMatC(1); setMatD(0); }}
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                دوران ۹۰° (مختلط)
              </button>
              <button
                type="button"
                onClick={() => { setMatA(1); setMatB(2); setMatC(0.5); setMatD(1); }}
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                تکین (det = 0)
              </button>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 space-y-2 text-xs font-mono" dir="ltr">
              <div className="flex justify-between">
                <span className="text-slate-500">det(A):</span>
                <span className={`font-bold tabular-nums ${matRes.isInvertible ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                  {matRes.determinant.toFixed(3)} ({matRes.isInvertible ? 'Invertible' : 'Singular'})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">tr(A):</span>
                <span className="tabular-nums">{matRes.trace.toFixed(3)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Eigenvalues λ:</span>
                <span className="font-semibold text-sky-600 dark:text-sky-400 tabular-nums">
                  {matRes.eigenvaluesReal
                    ? `${matRes.eigenvaluesReal[0].toFixed(2)}, ${matRes.eigenvaluesReal[1].toFixed(2)}`
                    : 'Complex Conjugate'}
                </span>
              </div>
            </div>
          </aside>

          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs text-slate-600 dark:text-slate-400">
              <span>تبدیل دایره واحد و بردارهای پایه تحت نگاشت خطی Ax</span>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-sky-600 inline-block" /> T(î)</span>
                <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" /> T(ĵ)</span>
              </div>
            </div>

            <div className="max-w-md mx-auto overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
              <svg viewBox="0 0 360 360" className="w-full h-auto block" role="img" aria-label="تبدیل خطی دایره واحد و بردارهای پایه در صفحه">
                <line x1="0" y1="180" x2="360" y2="180" stroke="#94a3b8" strokeWidth="1" />
                <line x1="180" y1="0" x2="180" y2="360" stroke="#94a3b8" strokeWidth="1" />
                {/* Original Unit Circle */}
                <path d={circlePath} fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 4" />
                {/* Transformed Ellipse */}
                <path d={ellipsePath} fill="rgba(14, 165, 233, 0.14)" stroke="#0284c7" strokeWidth="2.5" />
                {/* Basis Vectors */}
                <line x1="180" y1="180" x2={mapMatX(matRes.transformedBasisI[0])} y2={mapMatY(matRes.transformedBasisI[1])} stroke="#0284c7" strokeWidth="3" />
                <circle cx={mapMatX(matRes.transformedBasisI[0])} cy={mapMatY(matRes.transformedBasisI[1])} r="4.5" fill="#0284c7" />
                <line x1="180" y1="180" x2={mapMatX(matRes.transformedBasisJ[0])} y2={mapMatY(matRes.transformedBasisJ[1])} stroke="#f59e0b" strokeWidth="3" />
                <circle cx={mapMatX(matRes.transformedBasisJ[0])} cy={mapMatY(matRes.transformedBasisJ[1])} r="4.5" fill="#f59e0b" />
              </svg>
            </div>
          </section>
        </div>
      )}

      {/* TAB 4: Bayes Theorem */}
      {activeTab === 'probability' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                به‌روزرسانی باور با قضیه بیز (درس ۶.۱)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                تأثیر نرخ پایه P(H) بر احتمال پسین P(H|+) را بدون افتادن در مغالطه دادستان مشاهده کنید.
              </p>
            </div>

            <label className="block space-y-1">
              <span className="flex justify-between text-xs text-slate-700 dark:text-slate-300">
                <span>نرخ پایه / پیشین P(H)</span>
                <span className="font-mono tabular-nums">{priorPct}%</span>
              </span>
              <input type="range" min={0.5} max={50} step={0.5} value={priorPct} onChange={(e) => setPriorPct(Number(e.target.value))} className="w-full accent-sky-600" />
            </label>

            <label className="block space-y-1">
              <span className="flex justify-between text-xs text-slate-700 dark:text-slate-300">
                <span>حساسیت تست P(+ | H)</span>
                <span className="font-mono tabular-nums">{sensPct}%</span>
              </span>
              <input type="range" min={50} max={100} step={1} value={sensPct} onChange={(e) => setSensPct(Number(e.target.value))} className="w-full accent-emerald-600" />
            </label>

            <label className="block space-y-1">
              <span className="flex justify-between text-xs text-slate-700 dark:text-slate-300">
                <span>خطای مثبت کاذب P(+ | ¬H)</span>
                <span className="font-mono tabular-nums">{fprPct}%</span>
              </span>
              <input type="range" min={0.5} max={30} step={0.5} value={fprPct} onChange={(e) => setFprPct(Number(e.target.value))} className="w-full accent-amber-600" />
            </label>
          </section>

          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-2">
              <div className="text-xs text-slate-500 dark:text-slate-400">احتمال پسین دقیق P(H | +)</div>
              <div className="text-4xl font-extrabold text-sky-700 dark:text-sky-400 tabular-nums" dir="ltr">
                {(bayesRes.posterior * 100).toFixed(2)}%
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                نسبت جهش باور نسبت به پیشین: <strong className="tabular-nums">{bayesRes.liftFactor.toFixed(1)}×</strong>
              </p>
            </div>

            <div className="space-y-3">
              <div className="text-xs text-slate-600 dark:text-slate-400">
                سهم مثبت واقعی در برابر مثبت کاذب میان کل تست‌های مثبت:
              </div>
              <div className="h-7 w-full rounded-xl overflow-hidden flex border border-slate-200 dark:border-slate-800">
                <div
                  className="bg-emerald-600 h-full transition-all"
                  style={{ width: `${(bayesRes.posterior * 100).toFixed(1)}%` }}
                  title="مثبت واقعی"
                />
                <div
                  className="bg-amber-500 h-full transition-all"
                  style={{ width: `${((1 - bayesRes.posterior) * 100).toFixed(1)}%` }}
                  title="مثبت کاذب"
                />
              </div>
              <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400 font-mono" dir="ltr">
                <span>True Pos: {(bayesRes.truePositiveJoint * 100).toFixed(2)}%</span>
                <span>False Pos: {(bayesRes.falsePositiveJoint * 100).toFixed(2)}%</span>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* TAB 5: Mobile PWA & GitHub Pages Deploy */}
      {activeTab === 'deploy' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div className="flex items-center gap-2.5">
              <Smartphone className="w-5 h-5 text-sky-600 dark:text-sky-400" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                پیش‌نمایش آیکون موبایل (PWA Maskable Safe-Zone)
              </h2>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              اپلیکیشن فعلی دارای فایل‌های کامل <code className="font-mono">pwa-192x192.png</code>، <code className="font-mono">pwa-512x512.png</code> و <code className="font-mono">pwa-maskable-512x512.png</code> است تا بدون بریدگی روی اندروید و آیفون نصب و با LocalStorage آفلاین اجرا شود.
            </p>
            <div className="flex items-center gap-6 py-2">
              <div className="flex flex-col items-center gap-2">
                <div className="w-24 h-24 rounded-full border-2 border-dashed border-sky-500 p-2 bg-slate-900 flex items-center justify-center">
                  <img src="./pwa-maskable-512x512.png" alt="آیکون دایره‌ای" className="w-full h-full rounded-full object-contain" />
                </div>
                <span className="text-xs text-slate-500">برش دایره‌ای (Pixel)</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-24 h-24 rounded-2xl border border-slate-300 dark:border-slate-700 p-1 bg-slate-900 flex items-center justify-center">
                  <img src="./pwa-512x512.png" alt="آیکون مربعی" className="w-full h-full rounded-xl object-contain" />
                </div>
                <span className="text-xs text-slate-500">صفحه خانه iOS</span>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              تولیدکننده تنظیمات انتشار روی GitHub Pages
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs space-y-1">
                <span className="text-slate-600 dark:text-slate-400">نام مخزن گیت‌هاب</span>
                <input
                  type="text"
                  dir="ltr"
                  value={repoName}
                  onChange={(e) => setRepoName(e.target.value)}
                  className="w-full min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-xs"
                />
              </label>
              <label className="text-xs space-y-1">
                <span className="text-slate-600 dark:text-slate-400">شاخه انتشار</span>
                <input
                  type="text"
                  dir="ltr"
                  value={branchName}
                  onChange={(e) => setBranchName(e.target.value)}
                  className="w-full min-h-[40px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-xs"
                />
              </label>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-slate-500" dir="ltr">
                <span>vite.config.ts</span>
                <button
                  type="button"
                  onClick={() => handleCopy('vite', generateGitHubPagesViteConfig(repoName))}
                  className="inline-flex items-center gap-1 text-sky-600 hover:text-sky-700 cursor-pointer"
                >
                  {copiedId === 'vite' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === 'vite' ? 'کپی شد' : 'کپی'}</span>
                </button>
              </div>
              <pre dir="ltr" className="p-3 rounded-xl bg-slate-950 text-slate-100 font-mono text-[11px] overflow-x-auto max-h-40">
                {generateGitHubPagesViteConfig(repoName)}
              </pre>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-slate-500" dir="ltr">
                <span>.github/workflows/deploy.yml</span>
                <button
                  type="button"
                  onClick={() => handleCopy('yml', generateGitHubActionsWorkflow(branchName))}
                  className="inline-flex items-center gap-1 text-sky-600 hover:text-sky-700 cursor-pointer"
                >
                  {copiedId === 'yml' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === 'yml' ? 'کپی شد' : 'کپی'}</span>
                </button>
              </div>
              <pre dir="ltr" className="p-3 rounded-xl bg-slate-950 text-slate-100 font-mono text-[11px] overflow-x-auto max-h-40">
                {generateGitHubActionsWorkflow(branchName)}
              </pre>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
