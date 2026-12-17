// Usage: node dump-topic.mjs <repo> <relative topic file, e.g. phase1/week1-...json> [--en]
// Prints the Vietnamese overlay (or English with --en) as readable text, each field tagged with its
// source file:line, walkthrough steps merged with English scene, quiz with the correct answer marked.
import fs from 'node:fs';
import path from 'node:path';

const [repo, rel, flag] = process.argv.slice(2);
const enPath = path.join(repo, 'src/content', rel);
const viPath = path.join(repo, 'src/content/vi', rel);
const useEn = flag === '--en';
const srcPath = useEn ? enPath : viPath;
const raw = fs.readFileSync(srcPath, 'utf8');
const lines = raw.split('\n');
const en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
const src = JSON.parse(raw);

// Find source line of a JSON string value, scanning forward from a cursor so repeated text maps in order.
let cursor = 0;
function lineOf(value) {
  if (typeof value !== 'string' || !value) return '?';
  const needle = JSON.stringify(value).slice(1, 41);
  for (let i = cursor; i < lines.length; i++) {
    if (lines[i].includes(needle)) { cursor = i; return i + 1; }
  }
  return '?';
}
const rp = path.relative(repo, srcPath);
const out = [];
const p = (s) => out.push(s);
p(`##### ${rp}  (EN: src/content/${rel})`);
p(`TITLE [L${lineOf(src.title)}]: ${src.title}`);
p(`TAGLINE [L${lineOf(src.tagline)}]: ${src.tagline}`);
src.sections.forEach((s, i) => {
  const e = en.sections[i];
  p(`\n=== §${i} ${s.type}${s.title ? ` "${s.title}"` : ''} ${s.title ? `[L${lineOf(s.title)}]` : ''}`);
  for (const k of ['content', 'caption', 'label', 'explanation', 'variant']) {
    if (s[k] !== undefined) p(`-- ${k} [L${lineOf(s[k])}]:\n${s[k]}`);
  }
  const lang = s.language ?? e.language;
  const code = s.code ?? e.code;
  if (code) p(`-- code (${lang}) [L${lineOf(s.code ?? '')}]:\n${code}`);
  const mer = s.mermaid ?? e.mermaid;
  if (mer) p(`-- mermaid [L${lineOf(s.mermaid ?? '')}]:\n${mer}`);
  if (s.items) s.items.forEach((it) => p(`  * [L${lineOf(typeof it === 'string' ? it : it.text)}] ${typeof it === 'string' ? it : JSON.stringify(it)}`));
  if (e.nodes) p(`-- nodes: ${JSON.stringify(e.nodes)}`);
  if (s.steps) s.steps.forEach((st, j) => {
    const est = e.steps[j];
    const { nodes: _n, edges: _e, ...txt } = st;
    p(`  step ${j} [L${lineOf(st.title ?? st.text ?? st.narration ?? '')}] ${JSON.stringify(txt)}`);
    const scene = Object.fromEntries(Object.entries(est).filter(([k]) => !(k in txt)));
    if (Object.keys(scene).length) p(`     scene: ${JSON.stringify(scene)}`);
  });
  for (const k of Object.keys(s)) if (!['type', 'title', 'content', 'caption', 'label', 'explanation', 'variant', 'code', 'language', 'mermaid', 'items', 'steps', 'nodes'].includes(k)) p(`-- ${k}: ${JSON.stringify(s[k])}`);
});
p('\n=== QUIZ');
src.quiz.forEach((q, i) => {
  const c = en.quiz[i].correct;
  p(`\n${q.id} [L${lineOf(q.question)}] ${q.question}`);
  q.options.forEach((o, j) => p(`   ${j === c ? '[x]' : '[ ]'} ${o}`));
  p(`   => [L${lineOf(q.explanation)}] ${q.explanation}`);
});
if (src.visualizerCaption || en.visualizer) p(`\nVISUALIZER: ${JSON.stringify(en.visualizer)} ${src.visualizerCaption ?? ''}`);
console.log(out.join('\n'));
