# Verbosity audit — batch-b (phase4, phase11, phase12, phase13)

Word counts are prose words, which here means section content, diagram captions, code-example explanations and takeaways. Code blocks are excluded. Owners for DUP-X were checked against the concept map and against sibling chapters (phase3/graphs, phase3/union-find-disjoint-set, phase3/trees-heaps, phase2/object-oriented-programming, phase2/functions-scope-closures).

## phase4

### phase4/sorting-algorithms.json — TRIM  (total ~4,380 words, est. removable ~670 words)
- #0 (intro) — DUP-IN — paragraph 3 previews all five algorithms and their complexities, which #2 and #3–#12 then teach in full. Cut it to one sentence.
- #2 "Sorting a Hand of Playing Cards — Four Ways" — PADDING — re-describes bubble, selection and merge sort right before their sections. Keep the insertion-sort and quicksort images and cut the rest (~150).
- #16 "Heapsort and Introsort" — DUP-X — the heapsort mechanics are owned by phase3/trees-heaps #19 "Heap Sort". Keep only introsort/pdqsort (~100).
- #17 "Common Misconceptions and Edge Cases" — DUP-IN — the duplicates/three-way paragraph repeats #9, the JS stability paragraph repeats #12, and the stack depth point repeats #9 (~120).
- #19 (callout, history) — TANGENT — von Neumann, Hoare and the ES2019 dates. Cut (~100).
- #20 (callout, interview traps) — DUP-IN — re-answers the points in #17 and the takeaways (~80).

### phase4/binary-search.json — TRIM  (total ~3,900 words, est. removable ~640 words)
- #0 (intro) — DUP-IN — the dictionary story duplicates #2, and the Bentley/Knuth history duplicates #16 (~150).
- #2 "The Dictionary Game and Its Hidden Contract" — DUP-IN — this is the intro's dictionary walk a second time. Keep only the "sorted is the contract" paragraph (~100).
- #15 "Real-World Applications Beyond Sorted Arrays" — TANGENT — the memory allocators, routing tables and sqrt items (sqrt is already code #18). Keep the B-tree, git bisect and answer-space items (~110).
- #16 "A Brief History: Why Getting It Right Took Over a Decade" — TANGENT — Mauchly, Lehmer, Bottenbruch and Pattis. The Bloch overflow story is already told in #6. Cut to one sentence (~180).
- #21 (callout, pitfalls) — DUP-IN — restates #4, #6 and #12 (~60).
- #22 (takeaways) — DUP-IN — the last bullet retells the history a third time (~40).

### phase4/dynamic-programming.json — TRIM  (total ~4,240 words, est. removable ~520 words)
- #0 (intro) — TANGENT — the Bellman/RAND naming anecdote and the roadmap paragraph (~100).
- #3 "The Two Hallmarks: Overlapping Subproblems" — DUP-IN — the last paragraph explains memoisation again, which #2 and #6 already do (~50).
- #10 "Coin Change: A Worked Recurrence Derivation" — DUP-IN — re-derives the coin-change recurrence already worked in #4 and used as the example in #8 (~90).
- #20 (callout, Bellman/RL history) — TANGENT (~90).
- #23 "Space Optimisation Techniques" — DUP-IN — the rolling array is already explained in #13 and in code #7 (~80).
- #24 (callout, five-step template) — DUP-IN — this is the four-step method from #8 renumbered, plus mistakes covered in #13 (~110).

### phase4/greedy-algorithms.json — TRIM  (total ~4,630 words, est. removable ~760 words)
- #12 "Dijkstra's Shortest Path: Greedy on a Graph" — DUP-X — owned by phase4/shortest-path-algorithms #5/#12 (complexity, negative edges, Bellman-Ford). Keep two sentences on why it counts as greedy (~220).
- #18 "Real-World Applications and Historical Context" — TANGENT — OSPF/BGP, OS schedulers, Belady and the Edmonds history. The Huffman uses repeat #7 (~170).
- #19 (callout, matroids/Rado–Edmonds) — TANGENT — beyond what interviews need (~110).
- #17 "Common Misconceptions and Edge Cases" — DUP-IN — misconception 4 is #14's false-greedy list, and the tie and empty edge cases repeat #4 (~90).
- #7 "Huffman Encoding" — DUP-IN — the last "real-world use" paragraph duplicates #18 (~50).
- #21 (callout, interview) — DUP-IN — interval partitioning is already in code #20, and coin change is already in #14 (~60).
- #22 (takeaways) — PADDING — at 351 words it re-explains the knapsack numbers and matroids (~60).

### phase4/divide-and-conquer.json — TRIM  (total ~4,200 words, est. removable ~720 words)
- #6 "Merge Sort: The Canonical Divide-and-Conquer Algorithm" — DUP-X — owned by phase4/sorting-algorithms #6 (merge, stability, O(n) space). Keep the recurrence view only (~200).
- #17 "Binary Search: Divide and Conquer Without Combine" — DUP-X — owned by phase4/binary-search (monotone predicate, answer-space search). Keep the T(n)=T(n/2)+O(1) line (~180).
- #18 "Edge Cases, Common Mistakes, and Real-World Considerations" — DUP-X — the midpoint overflow and off-by-one paragraphs belong to binary-search #6/#12, and the quicksort stack depth belongs to sorting #9 (~180).
- #19 (callout, history) — TANGENT (~100).
- #15 "Strassen's Algorithm" — TANGENT — the Coppersmith–Winograd and 2024 exponent "galactic" aside (~60).

### phase4/backtracking.json — TRIM  (total ~4,150 words, est. removable ~460 words)
- #0 (intro) — TANGENT — the Lehmer/CSP history paragraph (~80).
- #14 "Backtracking Complexity and Pruning Effectiveness" — DUP-IN — the N-Queens node counts repeat #9 (~60).
- #16 "Common Mistakes and How to Avoid Them" — DUP-IN — undo, pruning too late, duplicates and used[] vs start are all already in #3, #5, #6 and code #15 (~130).
- #19 (callout, history: Knuth, DLX, DPLL/CDCL) — TANGENT (~110).
- #20 (callout, interview patterns) — DUP-IN — repeats #16 and the takeaways (~80).

### phase4/shortest-path-algorithms.json — TRIM  (total ~3,650 words, est. removable ~460 words)
- #10 "Tracing Dijkstra Step by Step — A Detailed Walkthrough" — DUP-IN — the same graph is traced in the code #6 explanation and in diagram #11. Keep one of the three (~200).
- #16 "Choosing the Right Algorithm — And Real-World Variants" — TANGENT — SPFA, Johnson and the Contraction Hierarchies route-planner paragraph (~90).
- #18 (callout, history: Dijkstra's coffee story) — TANGENT (~110).
- #19 (callout, interview) — DUP-IN — early exit and stale entries repeat #6, #9 and #12 (~60).

### phase4/minimum-spanning-tree.json — HEAVY  (total ~3,670 words, est. removable ~840 words)
- #6 "Union-Find: The Engine of Kruskal's Algorithm" — DUP-X — owned by phase3/union-find-disjoint-set (path compression, rank, α(n)). Keep one sentence and a pointer (~180).
- #17 "Real-World Applications" — TANGENT — VLSI/Steiner, Christofides, Felzenszwalb segmentation, the STP mix-up and GHS (~220).
- #12 "Correctness: Both Algorithms Prove Themselves" — DUP-IN — re-applies the cut property that #3's last paragraph already maps onto Kruskal and Prim (~150).
- #18 (callout, history) — TANGENT (~110).
- #15 "Borůvka's Algorithm" — TANGENT — condense to two sentences (~80).
- #2 "Building a Road Network on a Budget" — DUP-IN — restates the intro and #3 (~60).
- #9 "Prim's Algorithm" — TANGENT — the Chazelle/KKT theoretical-bounds aside (~40).

### phase4/topological-sort.json — HEAVY  (total ~4,410 words, est. removable ~940 words)
- #0 (intro) — DUP-IN — paragraph 3 explains both algorithms in detail, and paragraph 4 is a roadmap (~180).
- #2 "The Construction Project Manager" — PADDING — a 349-word dual narrative of both algorithms. Half is enough (~120).
- #3 "What Makes a DAG — and Why Cycles Forbid Ordering" — DUP-IN — the A→B→C→A contradiction repeats the intro (~100).
- #15 "Real-World Applications in Depth" — PADDING/TANGENT — seven applications at 479 words (compiler data-flow, spreadsheets, deadlock, courses). Keep build/CI and package managers (~260).
- #16 (callout, history: Kahn, Tarjan, PERT) — TANGENT (~100).
- #17 "Common Mistakes and Edge Cases" — DUP-IN — neighbour-only vertices, disconnected graphs and post-order are already in the code #6 and #9 notes (~120).
- #18 (callout, interview) — DUP-IN — repeats #11 and the takeaways (~60).

### phase4/string-matching-algorithms.json — TRIM  (total ~4,320 words, est. removable ~810 words)
- #0 (intro) — DUP-IN — paragraph 3 previews all three algorithms and their complexities (~100).
- #3 "The Naive Algorithm" — PADDING — the best/worst/average cases are over-worked (~60).
- #11 (code explanation) — PADDING — "The original version mapped 'a' to 1…" is an edit-history note, not teaching (~40).
- #12 "Choosing the Right Algorithm" — DUP-IN — the Aho-Corasick paragraph repeats #13 and #15 (~60).
- #13 "Real-World Applications and Complexity Analysis in Depth" — TANGENT/DUP-IN — BLAST, grep/ripgrep internals, Snort and MOSS are tangents, and the amortised paragraph repeats #5/#6 (~200).
- #18 (callout, history) — TANGENT (~140).
- #19 (callout, interview) — DUP-IN (~60).
- #20 (takeaways) — PADDING — 400 words that re-explain every section (~150).

### phase4/bit-manipulation.json — TRIM  (total ~4,910 words, est. removable ~770 words)
- #0 (intro) — DUP-IN — paragraph 3 pre-lists the XOR swap, masks and Unix permissions (~80).
- #2 "A Panel of 32 Light Switches" — DUP-IN — walks every operator, which #3 immediately repeats in full (~200).
- #3 / #10 — DUP-IN — the XOR properties are explained in #3 and again in #10, and the XOR-swap caution in #10 is repeated in #19 (~130).
- #17 "Common Bit Manipulation Patterns at a Glance" — TANGENT — round to the next power of two, contiguous-run test, swap bits and reverse a byte, plus repeats of #7 (~150).
- #19 "Edge Cases, Pitfalls, and Language Specifics" — TANGENT — the C/C++20/C23 portability paragraph (~80).
- #20 (callout, history: Ritchie, Wegner, Nehalem) — TANGENT (~130).

### phase4/math-for-algorithms.json — TRIM  (total ~3,900 words, est. removable ~640 words)
- #0 (intro) — PADDING — the "this chapter builds…" paragraph (~60).
- #2 "Clocks, Tiles, a Sieve, and a Telescope" — DUP-IN — the sieve and fast-exponentiation analogies replay #6 and #12 step by step (~150).
- #10 "Fermat's Little Theorem and Why 10^9+7 Is Special" — DUP-IN/TANGENT — restates Fermat from #9 (~60), and the NTT-prime aside is a tangent (~50).
- #16 "Common Pitfalls and Edge Cases" — DUP-IN — the BigInt and 2⁵³ warnings are already in #9 and code #14 (~60).
- #17 "Real-World Applications" — TANGENT — Euler's totient and LCG/MINSTD (~120).
- #18 (callout, history) — TANGENT (~90).
- #19 (callout, checklist) — DUP-IN (~50).

## phase11

### phase11/logic-and-proofs.json — TRIM  (total ~4,480 words, est. removable ~540 words)
- #0 (intro) — DUP-IN — paragraph 4 defines all four proof techniques before their own sections (~150).
- #9 "Direct Proof" — PADDING — the second worked example (Gauss pairing) only exists to set up induction. One example is enough (~100).
- #15 "Proof by Contrapositive" — PADDING — the contrapositive-vs-contradiction paragraph overlaps #10 and diagram #16 (~60).
- #19 (callout, history: Boole, Frege, Gödel, Rocq) — TANGENT (~110).
- #20 (callout, mistakes/interview) — DUP-IN — converse, induction and contradiction tips repeat #5, #10, #12 and #15 (~120).

### phase11/sets-relations-functions.json — TRIM  (total ~4,150 words, est. removable ~820 words)
- #0 (intro) — DUP-IN — 389 words that define sets, relations and functions plus their classifications before #3, #6 and #11 do (~200).
- #2 (analogy) — DUP-IN — the bijection paragraph previews #11 and #16 (~50).
- #7 "Equivalence Relations and Partitions" — DUP-X — Myhill–Nerode is owned by phase12/finite-automata #13 (~60), and the Union-Find paragraph duplicates #14 (~70).
- #9 "Partial Orders, Total Orders, and Hasse Diagrams" — DUP-X — the topological-sort paragraph is owned by phase4/topological-sort (~50).
- #14 "Equivalence Relations in Code: Union-Find" — DUP-X — owned by phase3/union-find-disjoint-set. Keep one line (~160).
- #16 "Bijections and Cantor" — DUP-X — the uncomputability paragraph is owned by phase12/turing-machines-computability (~80).
- #17 (callout, history: Cantor/Kronecker) — TANGENT (~80).
- #18 "Relations in Databases" — PADDING — the SQL set-operation list repeats #3 (~70).

### phase11/combinatorics-counting.json — TRIM  (total ~3,750 words, est. removable ~540 words)
- #0 (intro) — PADDING — the roadmap paragraph (~60).
- #2 (analogy) — DUP-IN — the last paragraph previews pigeonhole and inclusion-exclusion (~60).
- #8 "The Binomial Theorem and Pascal's Triangle" — TANGENT — the diagonals "treasure trove" aside (~30).
- #10 "The Pigeonhole Principle" — DUP-X — the birthday paradox and hash-collision maths are owned by phase11/probability-for-cs #14 (and phase3/hash-tables). Keep only "pigeonhole guarantees, birthday makes it likely sooner" (~180).
- #14 "Combinatorics in Algorithm Analysis and CS Practice" — DUP-X — the hash load/empty-bucket formulas and the binomial distribution are owned by probability-for-cs (~120).
- #17 (callout, history) — TANGENT (~90).

### phase11/probability-for-cs.json — TRIM  (total ~4,610 words, est. removable ~790 words)
- #0 (intro) — DUP-IN — paragraph 3 explains conditional probability, Bayes and expectation before their sections (~120).
- #2 "A Biased Coin, a Spam Filter, and a Casino" — DUP-IN — the full spam-Bayes numbers (30% → 87%) are repeated in #6 and code #8, and indicator variables are repeated in #10 (~170).
- #12 "Analysing QuickSort with Probability" — DUP-X — the last paragraph on deterministic-pivot attacks is owned by phase4/sorting-algorithms #9 (~40).
- #16 "Las Vegas vs Monte Carlo" — TANGENT — Karger min-cut and the Monte Carlo integration and Chernoff amplification detail (~100).
- #18 "Tail Bounds and Concentration Inequalities" — TANGENT — Chebyshev and Chernoff with constants go beyond backend-interview depth. Keep a one-line Markov (~200).
- #19 (callout, history) — TANGENT (~100).
- #20 (callout, mistakes) — DUP-IN — repeats #3, #6 and #10 (~60).

### phase11/graph-theory-basics.json — HEAVY  (total ~4,040 words, est. removable ~1,150 words)
- #0 (intro) — PADDING — the Maps/Facebook/pip opener plus a roadmap (~100).
- #2 "Cities, Roads, and the Degree of a Hub" — DUP-IN — the handshaking lemma is explained here and again in #3 (~100).
- #6 "Graph Representations in Code" — DUP-X — owned by phase3/graphs "Graph Representations: Adjacency List vs Adjacency Matrix" (~190).
- #8 / #10 (Euler and Hamilton sections) — TANGENT — the Königsberg narrative, the directed-Euler theorem and Dirac/Ore (~90).
- #12 "Graph Colouring and Bipartite Graphs" — TANGENT — planar/Euler's formula, Four Colour history and Brooks' theorem. Keep the bipartite test and NP-hardness (~150).
- #15 "Topological Sort — Ordering Dependencies in DAGs" — DUP-X — owned by phase4/topological-sort (and phase3/graphs). Replace with a pointer (~240).
- #17 (callout, history) — TANGENT (~80).
- #18 "Connectivity, Components, and Strongly Connected Components" — DUP-X — connected components are owned by phase3/graphs. Keep the SCC definition (~120).
- #19 (callout, traps) — DUP-IN — repeats #5, #10, #12 and #15 (~80).

## phase12

### phase12/finite-automata.json — TRIM  (total ~3,760 words, est. removable ~640 words)
- #0 (intro) — PADDING — the history line and roadmap (~60).
- #15 "What Regular Languages Can and Cannot Do" — DUP-X — the pumping-lemma statement and usage are owned by phase12/regular-languages-and-regex #11. Keep the closure list and "cannot count" (~140).
- #17 "Real-World Applications" — DUP-X/TANGENT — the regex-engine paragraph is owned by regex #14 (~110), and the hardware and grep/KMP asides are tangents (~60).
- #18 (callout, ReDoS) — DUP-X — owned by regex #17. It is the same Stack Overflow and Cloudflare incidents almost verbatim (~150).
- #19 (callout, interview) — DUP-IN (~40).
- #20 (takeaways) — DUP-IN — the pumping-lemma and ReDoS bullets re-explain (~80).

### phase12/regular-languages-and-regex.json — HEAVY  (total ~3,840 words, est. removable ~1,230 words)
- #0 (intro) — PADDING — a nine-item roadmap paragraph plus a "theory predicts everything" paragraph (~140).
- #4 "Deterministic Finite Automata: The Formal Machine" — DUP-X — the 5-tuple, run and trace are owned by phase12/finite-automata #3/#5. Keep a two-line recap (~220).
- #6 "Nondeterministic Finite Automata and the Subset Construction" — DUP-X — owned by finite-automata #6/#8 (~230).
- #10 "Closure Properties" — DUP-X — owned by finite-automata #15, including the product construction (~180).
- #14 "From Theory to Practice: How a Regex Engine Works" — DUP-X — step 2 (the Thompson construction fragments) is owned by finite-automata #10 (~60).
- #18 "Myhill-Nerode Theorem and Minimisation" — DUP-X — owned by finite-automata #13 (Myhill–Nerode and Hopcroft) (~190).
- #19 (callout, history) — TANGENT (~100).
- #20 / #21 (traps callout, takeaways) — DUP-IN — re-explain the pumping lemma and ReDoS a third time (~110).

### phase12/context-free-grammars.json — HEAVY  (total ~4,160 words, est. removable ~1,060 words)
- #0 (intro) — DUP-IN — the PDA paragraph duplicates #2 and #9, and the last paragraph is a roadmap (~180).
- #5 "Parse Trees" — DUP-IN/DUP-X — the LL/LR/hand-written-parser paragraph duplicates #13, and parse tree → AST is owned by phase13/abstract-syntax-trees (~100).
- #11 "Chomsky Normal Form and the CYK Algorithm" — TANGENT — CNF conversion steps and CYK tables are exam material. Keep one line saying general CFG parsing is O(n³) (~200).
- #13 "LL and LR Parsing: How Real Parsers Work" — DUP-X — LL/LR/LALR/PEG and real-compiler choices are owned by phase13/lexing-and-parsing #8/#16. Keep the C++/C lexer-hack paragraph (~250).
- #15 "The Pumping Lemma for CFLs" — TANGENT — the full proof and the copy language. Keep the statement that aⁿbⁿcⁿ is not context-free (~150).
- #17 (callout, history: Chomsky, BNF) — TANGENT (~120).
- #19 (callout, interview) — DUP-IN (~60).

### phase12/turing-machines-computability.json — TRIM  (total ~3,970 words, est. removable ~680 words)
- #0 (intro) — DUP-IN — paragraph 4 previews the halting problem, which #2 and #10 then cover (~120).
- #2 "An Infinite Notepad with a Rulebook" — DUP-IN — the halting paragraph previews #10 (~80).
- #7 "The Church-Turing Thesis" — TANGENT — the lambda-calculus, μ-recursive and Herbrand detail and the long list of equivalent models (~120).
- #9 "Encoding TMs as Strings" — TANGENT — the von Neumann EDVAC aside (~40).
- #13 "Decidable vs. Recognisable" — TANGENT — co-RE, TOTAL and EQ_TM go beyond interview depth (~100).
- #15 "Reductions" — TANGENT — the Post Correspondence Problem item (~50).
- #17 (callout, history: Entscheidungsproblem, Gödel, Busy Beaver) — TANGENT (~170).

### phase12/complexity-classes-p-np.json — HEAVY  (total ~4,490 words, est. removable ~1,060 words)
- #3 "Defining P" — TANGENT — the AKS Õ(b⁶), Hopcroft-Karp and LP-ellipsoid examples (~80).
- #4 / #17 / #20 (co-NP passages) — DUP-IN — co-NP is explained three times (end of #4, inside #17, and callout #20) (~100).
- #7 "Cook's Theorem" — TANGENT — the Levin and Karp-21 history (Karp's 21 is repeated at the start of #10) (~60).
- #10 "A Canonical Gallery of NP-Complete Problems" — TANGENT — CircuitSAT, the Christofides 2020 improvement and per-problem application lists (~120).
- #13 "Coping with NP-Completeness" — TANGENT — PTAS/Arora/APX-hard (~80).
- #14 "The Implications of P = NP vs P ≠ NP" — DUP-IN — the "landscape" paragraph (BPP/BQP/co-NP) duplicates #17 (~100).
- #16 "NP-Intermediate" — TANGENT — Ladner, the factoring co-NP argument and Babai. Keep one sentence saying factoring is believed to be NP-intermediate (~150).
- #17 "Beyond NP: PSPACE, EXPTIME" — TANGENT — the time-hierarchy and BPP detail (~120).
- #19 "Brief History and Context" — TANGENT — the relativisation, natural-proofs and algebrisation barriers. Nothing here serves a backend engineer (~250).

## phase13

### phase13/lexing-and-parsing.json — HEAVY  (total ~4,560 words, est. removable ~1,010 words)
- #0 (intro) — DUP-IN — paragraphs 2–3 pre-explain lexing and parsing in full, which #3 and #8 then teach (~120).
- #2 "Reading a Sentence in a Foreign Language" — DUP-IN — the lexical-vs-syntax error taxonomy is restated in #13 (~60).
- #6 "Formal Grammars" — DUP-X/DUP-IN — BNF and grammar formalism are owned by phase12/context-free-grammars #3 (~100), and the precedence-by-nesting paragraph is repeated in #15 (~80).
- #11 "Abstract vs. Concrete Syntax Trees" — DUP-X — owned by phase13/abstract-syntax-trees (#0 CST vs AST, #13 tooling) (~180).
- #15 "Operator Precedence and Associativity" — DUP-IN — this is the third explanation of precedence (after #6 and #8). Keep the associativity part (~120).
- #16 "Beyond Recursive Descent" — TANGENT — the parser-generator catalogue (ANTLR, nearley, Lark, tree-sitter) (~60).
- #19 "Real-World Applications" — DUP-X/PADDING — ESLint, Prettier and Babel are owned by abstract-syntax-trees #13, and the template/DSL/JSON list is padding (~180).
- #20 (callout, history) — TANGENT (~110).

### phase13/abstract-syntax-trees.json — HEAVY  (total ~4,110 words, est. removable ~860 words)
- #0 (intro) — DUP-IN — the CST-vs-AST paragraph makes the same point as #7, and the last paragraph is a roadmap (~150).
- #3 "The Two Phases Before the AST: Lexing and Parsing" — DUP-X — owned by phase13/lexing-and-parsing #3/#8. Keep a two-line recap (~200).
- #7 "How Operator Precedence Lives in Tree Depth" — DUP-X — owned by lexing-and-parsing #15 (and its diagram #7) (~130).
- #5 / #11 / #12 / #19 / #20 (ESTree vs Babel passages) — DUP-IN — the ESTree-vs-Babel naming differences are restated five times (~80).
- #13 "How Tools Use the AST" — PADDING — the Webpack and Rust-wave paragraphs can be halved (~50).
- #17 "ASTs Beyond JavaScript" — PADDING — the Python/HTML/SQL/Go tour makes one point four times (~150).
- #18 (callout, history/homoiconicity) — TANGENT (~100).

### phase13/interpreters-and-compilers.json — TRIM  (total ~4,240 words, est. removable ~650 words)
- #0 (intro) — DUP-IN — the four V8 tiers are listed here, again in diagram #9, again in #14, and again in the takeaways (~80).
- #2 "Translating a Foreign Book" — PADDING (~40).
- #10 "AOT Compilation" — TANGENT — Android ART dex2oat/baseline profiles and LTO (~100).
- #12 "The Tradeoffs in Detail" — TANGENT — HotSpot code-cache MB figures and the iOS/Edge JIT-policy details (~60).
- #14 "Real-World Runtimes" — TANGENT/DUP-IN — the Turboshaft/sea-of-nodes/Liftoff internals and the CPython 3.13/3.14 JIT and no-GIL build detail, and V8 tiers re-described (~260).
- #17 (callout, history: Hopper, Self, HotSpot) — TANGENT (~110).
- Cross-chapter note (not counted): phase1/week3-data-representation-program-execution re-covers AOT, interpretation, bytecode, JIT and "How V8 Executes JavaScript" (556w). This chapter is the deeper owner, so the trimming belongs there.

### phase13/type-systems.json — TRIM  (total ~4,590 words, est. removable ~820 words)
- #0 (intro) — DUP-IN — paragraph 3 defines every axis (static/dynamic, strong/weak, inference, generics, soundness) before its section (~150).
- #2 "The Warehouse Inspector" — DUP-IN — maps the same five axes again (~120).
- #7 "Type Inference" — TANGENT — the Hindley-Milner and Rust-unification detail (~80).
- #8 "Generics" — DUP-IN — the "Historical context" paragraph (Java 5, erasure, C++ templates) is repeated in #17 and #19 (~100), and the variance paragraph overlaps #12's covariant arrays (~50).
- #12 "Soundness" — TANGENT — the progress/preservation formalism (~40).
- #17 "A Brief History: How Type Systems Evolved" — TANGENT — Russell to dependent types in 320 words (~280).

### phase13/programming-paradigms.json — HEAVY  (total ~4,720 words, est. removable ~1,480 words)
- #0 (intro) — PADDING — the Kuhn etymology and a pre-summary of each paradigm (~120).
- #2 "Five Ways to Get a Caesar Salad" — PADDING — five 70-word mini-stories. One line each is enough (~150).
- #4 "Object-Oriented Programming" — DUP-X — the four pillars, LSP and banana-gorilla are owned by phase2/object-oriented-programming (#4 Encapsulation, #6 Inheritance, #7 Composition, #10 Polymorphism, #12 Abstraction). Keep a paradigm-level summary (~350).
- #6 "Functional Programming" — DUP-X — pure functions, HOFs and closures are owned by phase2/functions-scope-closures #10/#18 (~250).
- #9 "Pure Functions, Immutability, and Side Effects in Depth" — DUP-IN — re-explains purity, immutability and closures from #6. Keep "functional core, imperative shell" and the concurrency point (~150).
- #14 "Logic Programming" — TANGENT — the package-manager solver catalogue (libsolv, PubGrub, conda, npm) and Datalog tooling (~150).
- #15 "How Paradigms Mix" — PADDING — four bullet lists that restate each section's "when it shines" (~80).
- #18 "Common Misconceptions" — DUP-X — composition over inheritance is owned by phase2/object-oriented-programming #7 (~80).
- #19 (callout, history) — TANGENT (~110).
- #20 (callout, interview) — DUP-IN (~40).

## Batch summary
- Removable total: about 21,500 of about 113,000 prose words (~19%). Verdicts: 9 HEAVY, 18 TRIM, 0 OK.
- Worst 3: phase12/regular-languages-and-regex (~33%, it re-teaches DFA/NFA/closure/Myhill–Nerode from finite-automata), phase13/programming-paradigms (~31%, it re-teaches phase2 OOP and closures), phase11/graph-theory-basics (~28%, it re-teaches phase3/graphs and phase4/topological-sort).
- Re-teaching between sibling chapters is the biggest cost: FA↔regex, CFG↔lexing↔AST, D&C→sorting/binary-search, greedy→Dijkstra, MST/sets→phase3 Union-Find, combinatorics↔probability (birthday/hash).
- Every chapter has a "Historical context" callout (≈100–300w) plus an interview callout that repeats the misconceptions section. Together that is about 4,000 words across the batch and the easiest safe cut.
- Intros routinely end in a "this chapter covers…" roadmap and pre-teach every section, and analogies then walk each section once more. A one-paragraph intro plus a short analogy would remove most DUP-IN.
