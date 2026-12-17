import type { GeneratedQuestion } from '@/types/interview-content-types';
import type { InterviewStringKey } from '@/lib/interview-ui-strings';

type T = (key: InterviewStringKey, vars?: Record<string, string | number>) => string;

const ATTR: Record<string, InterviewStringKey> = { kind: 'attrKind', count: 'attrCount', fill: 'attrFill', size: 'attrSize', rotation: 'attrRotation' };
const NS: Record<string, InterviewStringKey> = {
  'ns-arithmetic': 'ruleNsArithmetic', 'ns-geometric': 'ruleNsGeometric', 'ns-interleaved': 'ruleNsInterleaved', 'ns-interleaved-mixed': 'ruleNsInterleavedMixed', 'ns-second-difference': 'ruleNsSecondDifference',
  'ns-squares': 'ruleNsSquares', 'ns-cubes': 'ruleNsCubes', 'ns-fibonacci': 'ruleNsFibonacci', 'ns-add-then-multiply': 'ruleNsAddThenMultiply',
};
const NM: Record<string, InterviewStringKey> = {
  'nm-sum': 'ruleNmSum', 'nm-difference': 'ruleNmDifference', 'nm-product': 'ruleNmProduct', 'nm-double-plus': 'ruleNmDoublePlus', 'nm-plus-double': 'ruleNmPlusDouble',
  'nm-product-minus': 'ruleNmProductMinus', 'nm-product-plus': 'ruleNmProductPlus', 'nm-double-minus': 'ruleNmDoubleMinus',
};

const signed = (n: number | string) => (Number(n) > 0 ? `+${n}` : `−${Math.abs(Number(n))}`);
// these params are signed steps: shown as "+5" / "−3"; everywhere else the numbers are plain ("minus 3")
const SIGNED_KEYS = new Set(['ns-arithmetic', 'ns-squares', 'ns-cubes', 'ns-interleaved', 'ns-interleaved-mixed']);
const SIGNED_PARAMS = new Set(['d', 'd1', 'd2', 'k']);

/** One line per rule, in the UI language, built from the language-free ruleKey/ruleParams of a generated question. */
export function explainQuestion(q: GeneratedQuestion, t: T): string[] {
  const p = q.ruleParams;
  if (q.ruleKey === 'fig-odd') {
    const shared = Array.from({ length: Number(p.n) }, (_, i) => t(ATTR[String(p[`r${i + 1}`])]).toLowerCase()).join(', ');
    return [t('ruleFigOdd', { attrs: shared, broken: t(ATTR[String(p.broken)]).toLowerCase() }), t('ruleFigConstant')];
  }
  if (q.ruleKey === 'fig-matrix' || q.ruleKey === 'fig-series') {
    const lines = Array.from({ length: Number(p.n) }, (_, i) => {
      const [attr, type, step, orient] = String(p[`r${i + 1}`]).split('.');
      const a = t(ATTR[attr]);
      const line = t(orient === 'col' ? 'lineCol' : 'lineRow');
      const shown = attr === 'rotation' ? `${signed(step)}°` : signed(step);
      if (type === 'latin') return t('ruleFigLatin', { attr: a, line });
      if (type === 'cycle') return t('ruleFigCycle', { attr: a, p: step });
      return q.ruleKey === 'fig-series' ? t('ruleFigTurn', { attr: a, step: shown }) : t('ruleFigProgress', { attr: a, line, step: shown });
    });
    return [...lines, t('ruleFigConstant')];
  }
  const vars: Record<string, string | number> = { line: t(p.along === 'col' ? 'lineCol' : 'lineRow') };
  for (const [k, v] of Object.entries(p)) vars[k] = SIGNED_KEYS.has(q.ruleKey) && SIGNED_PARAMS.has(k) ? signed(v) : v;
  const key = NS[q.ruleKey] ?? NM[q.ruleKey];
  return key ? [t(key, vars)] : [];
}
