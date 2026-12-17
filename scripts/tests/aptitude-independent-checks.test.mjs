// Phase 5 review fixes: checks that do not share code with the generators (brute-force solvers, params -> answer,
// explanation text with exact numbers), dedupe, difficulty ordering, and run transitions.
import test from 'node:test';
import assert from 'node:assert/strict';
import { composeTest, GENERATORS, puzzleKey } from '../../src/lib/interview/aptitude/aptitude-test-composer.ts';
import { explainQuestion } from '../../src/lib/interview/aptitude-rule-explanation.ts';
import { describeFigure } from '../../src/lib/interview/aptitude-figure-description.ts';
import { aptitudeEn, aptitudeVi } from '../../src/lib/interview-ui-strings-aptitude.ts';
import { aptitudeRulesEn, aptitudeRulesVi } from '../../src/lib/interview-ui-strings-aptitude-rules.ts';
import { aptitudeFiguresEn, aptitudeFiguresVi } from '../../src/lib/interview-ui-strings-aptitude-figures.ts';

const dict = { en: { ...aptitudeEn, ...aptitudeRulesEn, ...aptitudeFiguresEn }, vi: { ...aptitudeVi, ...aptitudeRulesVi, ...aptitudeFiguresVi } };
const tFor = (lang) => (key, vars = {}) => {
  assert.ok(dict[lang][key] !== undefined, `missing ${lang} string ${key}`);
  return dict[lang][key].replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
};
const signed = (n) => (n > 0 ? `+${n}` : `−${Math.abs(n)}`);

// ---- independent brute-force solvers (written from scratch, not the generators' predicate families) ----
function solveSeries(t) {
  const out = new Set();
  for (let p = -3; p <= 5; p++) for (let r = -30; r <= 30; r++) if ([0, 1, 2, 3, 4].every((i) => t[i + 1] === p * t[i] + r)) out.add(p * t[5] + r);
  for (let p = -2; p <= 3; p++) for (let q = -2; q <= 3; q++) for (let r = -10; r <= 10; r++) if ([0, 1, 2, 3].every((i) => t[i + 2] === p * t[i + 1] + q * t[i] + r)) out.add(p * t[5] + q * t[4] + r);
  // a(n) = c3 n^3 + c2 n^2 + c1 n + c0 for n = 1..6 (c2 in halves, so everything is doubled)
  for (let c3 = 0; c3 <= 2; c3++) for (let c2 = -10; c2 <= 16; c2++) for (let c1 = -10; c1 <= 60; c1++) {
    const c0 = 2 * t[0] - (2 * c3 + c2 + 2 * c1);
    const f = (n) => 2 * c3 * n ** 3 + c2 * n ** 2 + 2 * c1 * n + c0;
    if ([2, 3, 4, 5, 6].every((n) => f(n) === 2 * t[n - 1])) out.add(f(7) / 2);
  }
  for (let x = 1; x <= 20; x++) for (let y = 2; y <= 5; y++) {
    if ([0, 2, 4].every((i) => t[i + 1] === t[i] + x) && [1, 3].every((i) => t[i + 1] === t[i] * y)) out.add(t[5] * y);
  }
  const arith = (s) => s[1] - s[0] === s[2] - s[1];
  const geo = (s) => s[0] !== 0 && s[1] * s[1] === s[0] * s[2];
  const ev = [t[0], t[2], t[4]];
  const od = [t[1], t[3], t[5]];
  if ((arith(ev) || geo(ev)) && (arith(od) || geo(od))) out.add(arith(ev) ? ev[2] + (ev[2] - ev[1]) : (ev[2] * ev[2]) / ev[1]);
  return out;
}

function solveGrid(g) {
  const out = new Set();
  const fns = [];
  for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) for (let c = -12; c <= 12; c++) fns.push((x, y) => a * x + b * y + c);
  for (let c = -12; c <= 12; c++) fns.push((x, y) => x * y + c);
  for (const byRow of [true, false]) {
    const at = (r, c) => (byRow ? g[r * 3 + c] : g[c * 3 + r]);
    for (const f of fns) if ([0, 1].every((r) => f(at(r, 0), at(r, 1)) === at(r, 2))) out.add(f(at(2, 0), at(2, 1)));
  }
  return out;
}

test('independent brute force: number series have one answer, equal to the stored one (1,000 seeds x 3 levels)', () => {
  for (const d of [1, 2, 3]) for (let seed = 1; seed <= 1000; seed++) {
    const q = GENERATORS['number-series'](seed, d, 'q');
    const answer = q.choices[q.answerIndex].value;
    const predicted = solveSeries(q.stem.values.slice(0, 6));
    assert.deepEqual([...predicted], [answer], `level ${d} seed ${seed}: ${q.stem.values} -> ${answer}, solver ${[...predicted]}`);
  }
});

test('independent brute force: number grids have one answer, equal to the stored one', () => {
  for (const d of [1, 2, 3]) for (let seed = 1; seed <= 1000; seed++) {
    const q = GENERATORS['number-matrix'](seed, d, 'q');
    const answer = q.choices[q.answerIndex].value;
    assert.deepEqual([...solveGrid(q.stem.values)], [answer], `level ${d} seed ${seed}: ${q.stem.values}`);
  }
});

// ---- ruleKey + ruleParams must regenerate the stored answer ----
const seriesAnswerFromParams = (key, p, t) => ({
  'ns-arithmetic': () => t[5] + p.d,
  'ns-geometric': () => t[5] * p.r,
  'ns-interleaved': () => t[4] + p.d1,
  'ns-interleaved-mixed': () => t[4] + p.d1,
  'ns-second-difference': () => t[5] + (t[5] - t[4]) + p.k,
  'ns-squares': () => (Math.round(Math.sqrt(t[5] - p.k)) + 1) ** 2 + p.k,
  'ns-cubes': () => (Math.round(Math.cbrt(t[5] - p.k)) + 1) ** 3 + p.k,
  'ns-fibonacci': () => t[4] + t[5],
  'ns-add-then-multiply': () => t[5] * p.y,
}[key]());

const gridRule = { 'nm-sum': (x, y) => x + y, 'nm-difference': (x, y) => x - y, 'nm-product': (x, y) => x * y, 'nm-double-plus': (x, y, p) => p.m * x + y, 'nm-plus-double': (x, y, p) => x + p.m * y, 'nm-product-minus': (x, y, p) => x * y - p.k, 'nm-product-plus': (x, y, p) => x * y + p.k, 'nm-double-minus': (x, y, p) => p.m * x - y };

test('ruleKey/ruleParams regenerate the stored answer (number series and grids)', () => {
  const seen = new Set();
  for (const d of [1, 2, 3]) for (let seed = 1; seed <= 400; seed++) {
    const s = GENERATORS['number-series'](seed, d, 'q');
    seen.add(s.ruleKey);
    assert.equal(seriesAnswerFromParams(s.ruleKey, s.ruleParams, s.stem.values), s.choices[s.answerIndex].value, `${s.ruleKey} seed ${seed}`);
    const m = GENERATORS['number-matrix'](seed, d, 'q');
    seen.add(m.ruleKey);
    const g = m.stem.values;
    const [x, y] = m.ruleParams.along === 'row' ? [g[6], g[7]] : [g[2], g[5]];
    assert.equal(gridRule[m.ruleKey](x, y, m.ruleParams), m.choices[m.answerIndex].value, `${m.ruleKey} seed ${seed}`);
  }
  assert.equal(seen.size, 9 + 8 - 0, [...seen].join());
});

// ---- explanation text: exact numbers, both languages, nothing left unreplaced ----
const nonSq = (t) => { for (let s = 0; s <= 8; s++) { const k = t[0] - (s + 1) ** 2; if (t.every((v, i) => v === (i + 1 + s) ** 2 + k)) return k; } };
const expectedTokens = (q) => {
  const t = q.stem.values.slice(0, 6);
  switch (q.ruleKey) {
    case 'ns-arithmetic': return [signed(t[1] - t[0])];
    case 'ns-geometric': return [String(t[1] / t[0])];
    case 'ns-interleaved': return [signed(t[2] - t[0]), signed(t[3] - t[1])];
    case 'ns-interleaved-mixed': return [signed(t[2] - t[0]), String(t[3] / t[1])];
    case 'ns-second-difference': return [String(t[1] - t[0]), String(t[2] - t[1] - (t[1] - t[0]))];
    case 'ns-squares': return [signed(nonSq(t))];
    case 'ns-cubes': return [signed(t[0] - 1)];
    case 'ns-add-then-multiply': return [String(t[1] - t[0]), String(t[2] / t[1])];
    default: return [];
  }
};

test('explainQuestion shows the real numbers for every number-series family, EN and VI', () => {
  const seen = new Set();
  for (const d of [1, 2, 3]) for (let seed = 1; seed <= 300; seed++) {
    const q = GENERATORS['number-series'](seed, d, 'q');
    seen.add(q.ruleKey);
    for (const lang of ['en', 'vi']) {
      const text = explainQuestion(q, tFor(lang)).join(' ');
      assert.ok(!/[{}]|undefined|NaN/.test(text), text);
      for (const tok of expectedTokens(q)) assert.ok(text.includes(tok), `${lang} ${q.ruleKey} ${q.stem.values}: "${text}" lacks ${tok}`);
    }
  }
  assert.equal(seen.size, 9);
  // the review's H1 example: +3 per step must read "+3", never "+9"
  const q = { ruleKey: 'ns-arithmetic', ruleParams: { d: 3 } };
  assert.ok(explainQuestion(q, tFor('en'))[0].includes('+3'));
  assert.ok(explainQuestion({ ruleKey: 'ns-squares', ruleParams: { k: -6 } }, tFor('en'))[0].includes('−6'));
  assert.ok(explainQuestion({ ruleKey: 'ns-cubes', ruleParams: { k: 2 } }, tFor('vi'))[0].includes('+2'));
});

test('explainQuestion for grids and figures: numbers match, no missing keys or leftovers', () => {
  for (let seed = 1; seed <= 300; seed++) {
    const d = (seed % 3) + 1;
    const m = GENERATORS['number-matrix'](seed, d, 'q');
    const g = m.stem.values;
    const [a, b, c] = m.ruleParams.along === 'row' ? [g[0], g[1], g[2]] : [g[0], g[3], g[6]];
    for (const lang of ['en', 'vi']) {
      const text = explainQuestion(m, tFor(lang)).join(' ');
      assert.ok(!/[{}]|undefined/.test(text), text);
      if (m.ruleKey === 'nm-product-minus' || m.ruleKey === 'nm-product-plus') assert.ok(text.includes(` ${Math.abs(a * b - c)}`), text);
      if (m.ruleParams.m !== undefined) assert.ok(text.includes(` ${m.ruleParams.m} `) || text.includes(`${m.ruleParams.m} `), text);
    }
    for (const sec of ['matrix', 'figure-series', 'odd-one-out']) {
      const q = GENERATORS[sec](seed, d, 'q');
      for (const lang of ['en', 'vi']) {
        const lines = explainQuestion(q, tFor(lang));
        assert.ok(lines.length >= 2 && lines.every((l) => !/[{}]|undefined/.test(l)), lines.join('|'));
        for (const c of q.choices) assert.ok(!/[{}]|undefined/.test(describeFigure(c.cell, tFor(lang))));
      }
    }
  }
  assert.equal(describeFigure({ shapes: [{ kind: 'triangle', count: 3, rotation: 180, fill: 'striped', size: 3 }] }, tFor('en')), '3 large triangle, striped, pointing down');
});

// ---- dedupe, difficulty ordering ----
test('no repeated puzzle inside a test (stems and whole puzzles), also for the narrow numeric level 1', () => {
  for (let seed = 1; seed <= 300; seed++) {
    const qs = composeTest({ seed, config: { sections: ['number-series', 'number-matrix'], count: 20, difficulty: 1 } });
    assert.equal(new Set(qs.map(puzzleKey)).size, 20, `seed ${seed}`);
  }
  for (let seed = 1; seed <= 60; seed++) {
    const qs = composeTest({ seed, config: { sections: ['matrix', 'figure-series', 'odd-one-out', 'number-series', 'number-matrix'], count: 40, difficulty: 1 } });
    assert.equal(new Set(qs.map(puzzleKey)).size, 40, `seed ${seed}`);
  }
});

test('difficulty is ordered: odd-one-out noise grows, number series level 3 is harder than 2, level 1 grids never go negative', () => {
  for (let seed = 1; seed <= 100; seed++) for (const d of [1, 2, 3]) assert.equal(GENERATORS['odd-one-out'](seed, d, 'q').ruleParams.n, 4 - d);
  const keys = (d) => new Set(Array.from({ length: 400 }, (_, i) => GENERATORS['number-series'](i + 1, d, 'q').ruleKey));
  assert.deepEqual([...keys(1)].sort(), ['ns-arithmetic', 'ns-geometric']);
  const k3 = keys(3);
  for (const easy of ['ns-fibonacci', 'ns-interleaved', 'ns-arithmetic', 'ns-geometric']) assert.ok(!k3.has(easy), easy);
  for (let seed = 1; seed <= 400; seed++) {
    const sq = GENERATORS['number-series'](seed, 3, 'q');
    if (sq.ruleKey === 'ns-squares') assert.ok(Math.abs(sq.ruleParams.k) >= 5);
    if (sq.ruleKey === 'ns-second-difference') assert.ok(sq.ruleParams.k >= 3);
    const m = GENERATORS['number-matrix'](seed, 1, 'q');
    assert.ok(m.stem.values.every((v) => v === null || v >= 0) && m.choices[m.answerIndex].value >= 0, `seed ${seed}`);
  }
});

