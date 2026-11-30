# Pass 2 (one owner per concept) — batch-b (phase4, phase11, phase12, phase13)

Prose words (section content + explanations + takeaways, code excluded), HEAD → now. EN and vi edited in
lockstep; vi `sourceHash` and EN `readTime` refreshed; each file validated alone (validate-content
"1 topics checked", validate-translations "1/178", 0 errors, 0 warnings). Not committed.

**Total: 53,494 → 50,172 words (−3,322) across 15 chapters.**

The phase4 rows were partly done by the earlier run that was killed. I kept that work after checking it,
then refreshed its hashes and readTime and validated it.

| Chapter | Before → after | Condensed to recap + link (owner) |
|---|---|---|
| phase4/sorting-algorithms | 3585 → 3597 | #16 heapsort mechanics → [Trees & Heaps]; introsort/pdqsort kept. #6 gained "at most n − 1 comparisons" (moved from D&C) |
| phase4/binary-search | 3381 → 3432 | owner: gained the peak-finding item (#15) moved from D&C |
| phase4/divide-and-conquer | 3681 → 3206 | #6 merge sort → recurrence + stability/space recap → [Sorting Algorithms]; #17 binary search → recurrence + monotone predicate → [Binary Search]; #18 midpoint overflow / off-by-one / quicksort stack depth → one paragraph each with links |
| phase4/greedy-algorithms | 3965 → 3760 | #12 Dijkstra → "why it counts as greedy" + negative edges → [Shortest Paths] |
| phase4/minimum-spanning-tree | 3216 → 3113 | #6 Union-Find → find/union, path compression, rank, α(V) recap → [Union-Find / Disjoint Set] |
| phase11/sets-relations-functions | 3419 → 3233 | #7 Myhill–Nerode → one sentence → [Finite Automata]; #7 duplicate Union-Find paragraph removed; #9 topological sort → linear-extension sentence → [Topological Sort]; #14 Union-Find → recap (kept path compression for quiz) → [Union-Find]; #16 kept the counting argument (quiz; owner lacks it) + link → [Turing Machines] |
| phase11/combinatorics-counting | 3271 → 3126 | #10 birthday paradox maths → "pigeonhole guarantees, birthday makes it likely sooner" → [Probability for CS]; #14 hash-load formulas → [Probability for CS] / [Hash Tables]; binomial distribution → [Probability for CS] |
| phase11/probability-for-cs | 3951 → 4009 | owner: gained the 64-bit-ID ≈ 5 billion birthday bound, expected empty buckets m(1−1/m)ⁿ ≈ m/e, the occupied-bucket collision count, and A/B tests under the binomial distribution. #12 fixed-pivot paragraph → [Sorting Algorithms] |
| phase11/graph-theory-basics (survey) | 3457 → 3047 | #6 representations → map paragraph → [Graphs]; #15 topological sort → DAG definition + two algorithms in one line each (Kahn diagram kept) → [Topological Sort]; #17 components/SCC → definitions kept (weak/strong, SCC, condensation), Kosaraju/Tarjan → [Graphs] |
| phase12/finite-automata | 3334 → 3191 | owner: gained Myhill–Nerode aⁿbⁿ proof (#13), De Morgan intersection and homomorphism closure (#15). #15 pumping-lemma detail → [Regular Languages & Regex]; #17 regex-engine paragraph → 2 sentences → regex; #18 ReDoS callout → mechanism only (kept for quiz), incidents → regex |
| phase12/regular-languages-and-regex | 3198 → 2628 | #4 DFA, #6 NFA/subset construction, #10 closure properties, #14 Thompson fragments, #18 Myhill–Nerode → recaps → [Finite Automata]. Kept for this chapter: quiz facts (δ: Q×Σ→Q, 2ⁿ bound, Myhill–Nerode statement), engine strategies; #14 gained the .NET NonBacktracking / V8 linear-engine facts |
| phase12/context-free-grammars | 3456 → 3152 | #5 parse tree → AST → [Abstract Syntax Trees]; LL/LR paragraph in #5 cut to a pointer; #13 LL/LR/LALR/PEG → 3 bullets → [Lexing & Parsing]; C/C++ lexer-hack paragraph kept |
| phase13/lexing-and-parsing | 3840 → 3610 | owner: #16 gained LALR(1) table size, bison users (PHP, PostgreSQL), Go/Ruby leaving yacc, packrat O(n). #6 BNF formalism → [Context-Free Grammars]; #11 CST vs AST → recap (quiz) → [Abstract Syntax Trees]; #19 ESLint/Prettier/Babel → one line → AST |
| phase13/abstract-syntax-trees | 3698 → 3584 | owner: #0 gained lossless-CST examples (tree-sitter, Roslyn, rust-analyzer, LibCST). #3 lexing/parsing → recap (pipeline order kept for quiz) → [Lexing & Parsing]; #7 grammar-precedence sentence → link (tree-depth explanation kept) |
| phase13/programming-paradigms (survey) | 4042 → 3484 | #4 OOP four pillars → one line per pillar → [Object-Oriented Programming]; #6 FP → bullets (purity, immutability, HOF, composition, referential transparency, closures) → [Functions, Scope & Closures]; #9 closure paragraph trimmed (monads kept); #18 composition over inheritance → [OOP] |

Not done (out of scope or not DUP-X): interpreters-and-compilers. Its cross-chapter overlap is in phase1,
which belongs to another batch.

## Facts for other owners

Facts I kept in my chapter because the owner is in another batch and seems to lack them:

- **phase3/trees-heaps** (heapsort): heapsort is not stable, its parent↔child jumps are bad for the cache, and it typically runs 2–3× slower than quicksort. Kept in sorting-algorithms #16.
- **phase12/turing-machines-computability**: the counting argument. Programs are countable but functions ℕ→ℕ are not, so most functions are uncomputable. Kept in sets-relations-functions #16, which a quiz question depends on.
- **phase2/object-oriented-programming**: the pitfalls "AbstractSingletonProxyFactoryBean" over-modelling and race conditions from mutable shared objects. Kept in programming-paradigms #4.
- **phase2/functions-scope-closures**: referential transparency as a name, `pipe`/composition, and immutability (Immer). These are kept in programming-paradigms #6 as paradigm-level content.
