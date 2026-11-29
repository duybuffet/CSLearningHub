# Pass 1 — batch-b (phase4, phase11, phase12, phase13)

Prose words (section content + explanation + items, code excluded), git HEAD → now. EN and vi edited in lockstep; readTime and sourceHash updated. Validators: 27 topics, 0 errors / 0 warnings (content and vi). No quiz rewrites were needed.

**Batch total: 108,937 → 96,922 (−12,015, −11%).**

## phase4
- sorting-algorithms: 4270 → 3585 — intro preview/roadmap; card analogy to ~120w; history callout; 2 misconceptions repeating #9/#12; interview callout cut to linked-list point; JS-sort takeaway duplicate.
- binary-search: 3793 → 3381 — intro history/roadmap; duplicate dictionary walk in analogy; history #16 to 3 sentences (keeps Bentley 10%, Bloch/JDK overflow); safe-mid tip; history-retelling takeaway.
- dynamic-programming: 4021 → 3652 — Bellman naming story to 1 sentence; roadmap; analogy; RL history callout to 1 sentence; five-step template callout to its new points.
- greedy-algorithms: 4416 → 3965 — intro pre-teach/roadmap; analogy; tie/empty edge cases; "greedy" word history; bullets repeating #12/#14; coin-change takeaway shortened.
- divide-and-conquer: 4033 → 3681 — roadmap; analogy; history callout; D&C-vs-DP half of tip.
- backtracking: 3953 → 3515 — Lehmer history + roadmap; analogy; "pruning too late" mistake; history callout to 2 practical sentences; interview callout.
- shortest-path-algorithms: 3462 → 2987 — intro pre-teach paragraphs; analogy 270 → ~120; Dijkstra history callout; interview callout trimmed.
- minimum-spanning-tree: 3494 → 3216 — intro para 4; analogy 221 → ~110; history callout to 2 sentences (Prim–Jarník alias); interview callout trimmed.
- topological-sort: 4208 → 3624 — intro pre-teach + roadmap; analogy 349 → ~130; Kahn/Tarjan/PERT history; mistakes 3+4 merged; interview callout trimmed.
- string-matching-algorithms: 4090 → 3541 — intro para 3; analogy 255 → ~125; history callout; interview callout trimmed; takeaways shortened.
- bit-manipulation: 4753 → 4211 — intro roadmap; analogy 321 → ~115; history callout; interview traps already in #6/#10/#19.
- math-for-algorithms: 3751 → 3340 — intro roadmap; analogy 323 → ~130; history callout; checklist cut to four triggers.

## phase11
- logic-and-proofs: 4299 → 3717 — intro pre-teach of logic and proof techniques; analogy; history callout; tip cut to its 3 new points.
- sets-relations-functions: 3957 → 3419 — intro pre-teach; analogy bijection paragraph; Cantor/Kronecker callout; one misconception restating takeaways.
- combinatorics-counting: 3632 → 3271 — intro "four pillars" + roadmap; analogy preview; history callout; 2 tip lines repeating #15.
- probability-for-cs: 4447 → 3951 — intro three-pillars + roadmap; analogy cut to core mappings (full Bayes numbers stay in #6/#8); history callout.
- graph-theory-basics: 3920 → 3457 — intro roadmap; analogy ~100w; history callout; traps callout cut to 2 points.

## phase12
- finite-automata: 3559 → 3334 — intro roadmap; analogy ~115w; interview tip to one line.
- regular-languages-and-regex: 3662 → 3198 — two intro roadmap paragraphs; analogy; history callout; 2 traps repeating #11/#14; takeaway 6 shortened.
- context-free-grammars: 3919 → 3456 — intro roadmap and PDA preview; analogy; history callout to 2 sentences; interview tip to trick questions.
- turing-machines-computability: 3730 → 3452 — intro halting preview; analogy ~125w; history callout to 3 sentences.
- complexity-classes-p-np: 4288 → 3895 — analogy; #19 history 288 → ~120w; co-NP repeat in #20; tip keeps 3 of 7 patterns.

## phase13
- lexing-and-parsing: 4332 → 3840 — intro lexing/parsing pre-teach to one sentence; analogy 249 → ~115; history callout; traps tip cut to cover-grammar + "use a real parser"; generic takeaway.
- abstract-syntax-trees: 3937 → 3698 — intro roadmap sentence; analogy 166 → ~105; history callout cut to the homoiconicity sentences (quiz 9); interview tip compressed.
- interpreters-and-compilers: 4072 → 3727 — V8-tier detail and roadmap in intro; four-team analogy 271 → ~120; history callout.
- type-systems: 4445 → 3767 — intro axis pre-definitions and roadmap; analogy 281 → ~120; history #17 to 2 sentences; traps tip cut to the new points.
- programming-paradigms: 4494 → 4042 — Kuhn etymology and roadmap; salad analogy 347 → ~120; history callout; side-effect and composition tip bullets (both already in #9/#18).

## Deliberately kept
- type-systems #17 is kept as 2 sentences, retitled "Reified Generics and Richer Type Systems". Those are the only places C# reified generics, Go generics (2022), dependent types and refinement types appear.
- abstract-syntax-trees: the CST-vs-AST intro paragraph stays because it is taught nowhere else and quiz 0 needs it. The homoiconicity sentences stay for quiz 9.
- programming-paradigms #20: the Redux time-travel and React hooks bullets stay. Quiz 7 depends on them and they appear nowhere else.
- binary-search #16 and MST history are kept as 2–3 sentences (Bloch/JDK bug, Bentley 10%, Prim–Jarník alias). Turing machines keeps Gödel and Busy Beaver as concepts. P vs NP keeps the three proof barriers because a takeaway names them.
- Divide-and-conquer #18 (overflow and off-by-one) and the finite-automata ReDoS callout stay. These are cross-chapter duplicates for a later pass, and quiz 7 needs the ReDoS callout.
- Greedy misconception 4 and the matroid callout stay. The sets and probability misconception callouts stay because each item is a distinct gotcha.
