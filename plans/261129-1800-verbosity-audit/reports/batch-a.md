# Verbosity audit — batch-a (phase1, phase2, phase3, phase6)

Word counts are prose only (code blocks and diagrams excluded; walkthrough step text, code-example
explanations and key takeaways included). Section numbers are `sections[]` indexes. Removable
estimates are rounded.

Patterns that show up in almost every chapter (each one is listed again per chapter so the counts add up):
- **Intro previews the chapter**: a closing "This chapter covers: (1)… (7)…" paragraph, 80–180w.
- **History callout**: 90–175w of names and dates that don't help in an interview (TANGENT).
- **Summarising three times**: a misconceptions section, an interview callout and long key takeaways (250–420w) repeat the same points.
- **Analogy runs 200–320w** when about 120w would make the point.

---

## phase1

### phase1/week1-how-computers-work-binary-and-bits.json — TRIM  (total ~2,850 words, est. removable ~370)
- #0 intro — PADDING — the last paragraph is a numbered list of the 7 sections; cut it (~90w).
- #3 "Why Two States? The Physics of Transistors" — TANGENT — the Soviet Setun and SRAM/DRAM/MLC/TLC cell details; keep the noise-margin point (~90w).
- #15 "Common Misconceptions and Edge Cases" — DUP-X — the two's complement and overflow paragraphs re-teach what number-encoding owns; leave one line and a pointer (~120w).
- #16 history callout (Tukey, Buchholz, System/360) — TANGENT (~70w).

### phase1/week1-how-computers-work-logic-gates-boolean-algebra.json — TRIM  (total ~3,080 words, est. removable ~550)
- #0 intro — PADDING / DUP-IN — the Shannon thesis story is told here and again in #17; the last paragraph is a section list (~120w).
- #2 "Transistors to Gates: The Physical Layer" — TANGENT — CMOS pull-up/pull-down networks, transistor counts and leakage power go further than a backend engineer needs (~170w).
- #10 "The Full Adder…" — TANGENT — carry-lookahead and Kogge-Stone (~60w).
- #13 "NAND Universality" — TANGENT — the paragraph on standard-cell libraries and Nand-to-Tetris (~70w).
- #16 "Simplifying Boolean Expressions" — PADDING — the 4-step worked derivation could be 2 steps; drop the Quine-McCluskey line (~60w).
- #17 Shannon callout — TANGENT / DUP-IN with #0 (~70w).

### phase1/week1-how-computers-work-cpu-fetch-decode-execute.json — TRIM  (total ~4,520 words, est. removable ~900)
- #0 intro — PADDING — the "this chapter covers" list and the "note on level" paragraph (~100w).
- #2 "The Key CPU Components" — TANGENT — MAR/MDR and bus details, including the "modern CPUs actually…" aside (~120w).
- #5 "The Fetch Phase" / #6 "Decode" / #8 "Execute" — DUP-IN — the walkthrough (#9) now steps through F1–F4, decode and execute almost word for word; cut F1–F4 and the ADD-decode list from the prose (~200w).
- #12 "Interrupts and Exceptions" — DUP-X — re-teaches what phase5/system-calls-and-interrupts owns; 2 sentences and a pointer are enough (~100w).
- #13 "Instruction Set Architectures" — TANGENT — vendor and history list (Graviton/Axion/Cobalt/Grace, the MIPS company) (~130w).
- #14 "Pipelining" — TANGENT — load-use hazards, WAR/WAW and register renaming, more depth than needed (~150w).
- #16 misconceptions — DUP-IN — repeats out-of-order execution and branch prediction from #14 and names TAGE/perceptron predictors (~60w).
- #17 ENIAC / von Neumann callout — TANGENT (~60w).

### phase1/week1-how-computers-work-memory-hierarchy.json — HEAVY  (total ~4,430 words, est. removable ~950)
- #0 intro — PADDING — section-list paragraph (~80w).
- #2 "The Levels of the Hierarchy" — TANGENT — vendor specifics (AVX-512 register file, X3D, Apple L2, Zen 5 sizes); keep the ranges and the ratios (~120w).
- #7 "Cache Hits, Misses, and Their Cost" — DUP-IN — the miss-penalty list repeats #2, the walkthrough #8 and callout #18; the replacement and write policies overlap the walkthrough's eviction step (~100w).
- #9 "Cache Organisation: Sets, Ways, and Associativity" — TANGENT — tag/set/offset internals don't help in a backend interview; 2 sentences are enough (~150w).
- #13 "Virtual Memory and the TLB" — DUP-X — page tables, TLB and page faults are owned by phase5/virtual-memory (#5, #6, #9) (~250w).
- #15 "NUMA" — TANGENT — trim to the one-line "pin threads near memory" point (~80w).
- #16 "SSDs and the Changing Bottom of the Hierarchy" — TANGENT — Optane, CXL, SPDK and io_uring (~150w).

### phase1/week3-data-representation-number-encoding.json — HEAVY  (total ~4,060 words, est. removable ~850)
- #0 intro — PADDING — a 4-paragraph wind-up plus a notation note (~120w).
- #2 analogy — PADDING — the clock and calculator analogies run 266w (~60w).
- #3 "Unsigned Integers" — DUP-X — place value and the 2ⁿ ranges are owned by binary-and-bits #4/#6 (~120w).
- #4 "Sign-Magnitude and Its Problems" — TANGENT — one's complement on UNIVAC/CDC; keep "+0/−0 and broken addition" in 2 sentences (~100w).
- #8 "Integer Overflow" — PADDING — three famous incidents (Gangnam, Ariane, 787) where one makes the point (~100w).
- #10 "Fixed-Point vs Floating-Point" — TANGENT — Doom and the PlayStation coprocessor (~50w).
- #15 "Bits, Bytes, and the Bigger Picture of Data Widths" — TANGENT — C `long double` per platform and the ML FP8/FP4 formats (~120w).
- #19 "Hexadecimal" — DUP-X — fully re-teaches what binary-and-bits #10 owns (~140w).
- #20 subnormals callout — TANGENT — microcode assists and FTZ/DAZ (~100w).

### phase1/week3-data-representation-character-encoding.json — HEAVY  (total ~4,670 words, est. removable ~1,100)
- #0 intro — PADDING — 4 paragraphs, the third a section list (~130w).
- #2 analogy — PADDING — 219w; the codebook vs transmission-format point fits in half (~80w).
- #3 "ASCII" — TANGENT — the 1963/1967 history and parity bit; keep the case bit and CR/LF (~80w).
- #4 "Extended ASCII and the Encoding Tower of Babel" — TANGENT — the vendor list (8859-5, Shift-JIS, EUC-JP, GB*, Big5); keep Latin-1 and CP1252 because mojibake needs them (~170w).
- #5 "Unicode" — TANGENT — the plane-by-plane list (SIP, TIP, Plane 14…); "BMP vs the rest" is enough (~150w).
- #11 "UTF-32" — TANGENT — a whole section on an encoding nobody stores; 2 sentences are enough (~120w).
- #12 BOM — PADDING — the UTF-32 BOM bytes and the PHP/Python/cat list (~80w).
- #14 "Mojibake" — PADDING / TANGENT — the Notepad history, the Python 2 scenario and the email client case; keep the MySQL utf8mb4 example (~150w).
- #16 "Emoji, Grapheme Clusters…" — PADDING — five emoji categories where two make the point (~120w).
- #18 checklist callout — DUP-IN — 9 items that re-state #14, #16, #17 and the takeaways (~120w).

### phase1/week3-data-representation-program-execution.json — HEAVY  (total ~4,900 words, est. removable ~2,400)
- #2 analogy "Recipe Book vs Live Cooking Instructor" — DUP-X — phase13/interpreters-and-compilers #2 tells the same four-strategy analogy (~200w).
- #3 "Lexical Analysis" / #4 "Parsing and the AST" — DUP-X — owned by phase13/abstract-syntax-trees #3/#11/#13 (ESTree, acorn, astexplorer appear in both) (~270w).
- #6 "Semantic Analysis, IR, and Optimization" — DUP-X — owned by phase13 compilers; keep a 2-line pipeline recap (~150w).
- #7 "Ahead-of-Time Compilation" / #8 "Interpretation" / #10 "Bytecode and VMs" / #11 "JIT" / #15 "AOT vs JIT vs Interpretation" — DUP-X — the same five topics are phase13/interpreters-and-compilers #3/#5/#8/#10/#12; replace them with a ~150w summary and a link (~1,050w).
- #13 "How V8 Executes JavaScript" — DUP-X — the tiers, inline caches and deopt are covered in phase13 #14/#15 and phase22/nodejs-runtime-internals; the Wasm paragraph repeats callout #20 (~300w).
- #16 "Memory Layout at Runtime" — DUP-X — stack frames, stack overflow and the heap are owned by phase2/memory-stack-heap #3/#5 (~300w).
- #19 "Garbage Collection" — DUP-X — mark-sweep, generations and Orinoco are owned by phase2/garbage-collection (~220w).
- #20 Wasm callout — TANGENT / DUP-IN with #13 (~110w).
- Note: this chapter works as a survey of what phase2 and phase13 own. A short map with pointers would keep its value at about half the length.

## phase2

### phase2/memory-stack-heap.json — HEAVY  (total ~3,850 words, est. removable ~930)
- #0 intro — PADDING — 4 paragraphs: "unlocks a dozen things", interview framing and a section list (~150w).
- #2 analogy — PADDING — 262w (~80w).
- #11 "const, Immutability, and Object.freeze()" — DUP-X — the const-binding point is owned by functions-scope-closures #7 (~100w).
- #13 "Garbage Collection: How the Heap Cleans Itself" — DUP-X — mark-sweep, generational and compaction are owned by garbage-collection #3/#7/#9 (~250w).
- #15 "Closures and the Heap" — DUP-X — V8 Context sharing and listener leaks are owned by functions-scope-closures #10/#19 (~150w).
- #17 "Pass by Value of the Reference" — DUP-X / DUP-IN — call-by-sharing is owned by functions-scope-closures #3 and already covered in #7 here (~70w).
- #18 cross-language callout — TANGENT — Rust, CPython, Go escape analysis, C#/Swift structs (~130w).

### phase2/recursion.json — HEAVY  (total ~3,820 words, est. removable ~850)
- #0 intro — PADDING — 355w, 4 paragraphs plus a section preview (~180w).
- #2 analogy — PADDING (~60w).
- #4 "The Call Stack: What Actually Happens in Memory" — DUP-X — stack frames are owned by memory-stack-heap #3; the depth-limit paragraph is over-detailed (Node 22/23 on Apple silicon frame counts) (~150w).
- #7 "Tree Traversal: Where Recursion Truly Shines" — DUP-X — pre/in/post-order are owned by phase3/trees-heaps #7; keep 2 sentences and the height point (~170w).
- #15 "Tail-Call Optimization" — TANGENT — the "Elsewhere" paragraph on Scheme, Scala, Kotlin and Clang musttail (~70w).
- #17 "Common Recursion Patterns" — DUP-X — the quicksort and introsort detail is owned by phase4/sorting-algorithms; backtracking by phase4/backtracking (~120w).
- #19 history callout — TANGENT (~100w).

### phase2/big-o-complexity.json — TRIM  (total ~4,580 words, est. removable ~750)
- #0 intro — DUP-IN / PADDING — the Bachmann/Knuth history repeats callout #17; the last paragraph is a section list (~150w).
- #2 analogy — PADDING — 277w, four strategies (~80w).
- #7 "The Full Spectrum" — TANGENT — Held–Karp and branch-and-cut (~50w).
- #9 "Best, Average, and Worst Case" — DUP-X / TANGENT — the McIlroy killer inputs and the per-language sort list (TimSort, Powersort, driftsort) belong in phase4/sorting-algorithms (~150w).
- #14 "Space Complexity" — DUP-X — the TCO/Safari aside is owned by recursion #15 (~50w).
- #16 misconceptions — DUP-X — the "recursion is slow"/Fibonacci paragraph is owned by recursion #10; the hash-map asterisk is owned by hash-tables #11 (~120w).
- #17 history callout — TANGENT (~90w).
- #20 key takeaways — PADDING — 313w, re-states the Master Theorem in full (~60w).

### phase2/functions-scope-closures.json — TRIM  (total ~4,730 words, est. removable ~700)
- #0 intro — PADDING — the last paragraph lists every section (~120w).
- #2 / #3 / #10 / #15 language comparisons — TANGENT — the Python/Java/C++/Rust/Go asides add up to about 230w; keep only the Go 1.22 loop fix (~200w).
- #19 "Closures and Memory Leaks" — DUP-X — listener, interval and cache leaks plus heap snapshots are owned by garbage-collection #19 (the section points there itself); keep only the shared-Context point (~120w).
- #20 / #21 callouts — DUP-IN — "common mistakes" and the interview checklist re-state each other and the takeaways (~110w).
- #22 key takeaways — PADDING — 417w, re-explains every section (~150w).

### phase2/object-oriented-programming.json — TRIM  (total ~4,620 words, est. removable ~900)
- #0 intro — TANGENT / PADDING — the Simula/Smalltalk/Kay history and the section list (~180w).
- #2 analogy — PADDING (~50w).
- #4 "Encapsulation" — TANGENT — the Java/C#/Python/Go privacy paragraph (~80w).
- #6 "Inheritance" — TANGENT — the per-language list (C3 MRO, C++ virtual inheritance, Go embedding) (~90w).
- #10 "Polymorphism" — TANGENT — Strachey/Cardelli citations, erasure vs monomorphisation (~70w).
- #12 "Abstraction, Interfaces…" — TANGENT — the Node type-stripping paragraph is owned by phase22/nodejs-backend-frameworks-and-patterns #13 (~70w).
- #17 "Method Resolution" — TANGENT — Smalltalk/Objective-C/Ruby message sending; keep vtables in one line (~70w).
- #19 "OOP in Context" — DUP-X — previews SOLID, patterns and paradigms owned by phase9/10/13 (~150w).
- #22 key takeaways — PADDING — 416w (~140w).

### phase2/garbage-collection.json — HEAVY  (total ~5,470 words, est. removable ~1,300)
- #0 intro — PADDING — the last paragraph is a 12-item section list (~130w).
- #2 "Manual vs Automatic" — TANGENT — the C++ RAII paragraph (~60w).
- #5 "Reference Counting" — TANGENT — Swift ARC/[weak self], C++ shared_ptr and Rust Rc details; keep CPython (~120w).
- #11 "Stop-the-World, Incremental, and Concurrent" — TANGENT — barrier taxonomy (Yuasa SATB, Go hybrid, ZGC/Shenandoah read barriers) (~150w).
- #14 "Inside V8: Orinoco" — DUP-X (partial) — the flags and heap limits overlap phase22/nodejs-runtime-internals #16; keep one owner (~100w).
- #15 "JVM and Go: Two Different Philosophies" — TANGENT — 437w on G1/ZGC/Shenandoah JDK versions and Go Green Tea for a Node+Rails reader; a 2-sentence contrast is enough (~330w).
- #16 "Rust: Ownership and Borrowing" — TANGENT — 289w (~220w).
- #17 "Weak References…" — TANGENT — the Java finalize/C#/Python paragraph (~90w).
- #22 key takeaways — PADDING — 404w, re-lists JVM/Go/Rust (~100w).
- Note: Ruby's GC, which the reader needs, is missing here while JVM/Go/Rust get ~1,000w.

## phase3

### phase3/arrays-linked-lists.json — HEAVY  (total ~3,760 words, est. removable ~900)
- #0 intro — PADDING — preview paragraph (~120w).
- #2 analogy — PADDING (~60w).
- #4 "Dynamic Arrays — Automatic Resizing and Amortised Cost" — DUP-X — the doubling geometric-series proof is owned by big-o-complexity #11; keep the growth factors (~150w).
- #6 "Why Caches Love Arrays" — DUP-X — cache lines and latency numbers are owned by phase1/memory-hierarchy #5 (~150w).
- #13 "The Big-O Comparison Table" — DUP-IN — 286w re-explains #3–#10 row by row; a table alone is enough (~150w).
- #17 "Real-World Usage" — TANGENT — the Linux list_head/EEVDF, Redis sampling and deque internals (~120w).
- #19 history callout — TANGENT (~100w).
- #10 doubly linked lists — PADDING — the byte-by-byte memory accounting (~50w).

### phase3/stacks-queues.json — HEAVY  (total ~3,220 words, est. removable ~780)
- #0 intro — PADDING — 288w (~130w).
- #2 analogy — PADDING — 260w (~80w).
- #3 "The Stack in Detail" — DUP-X — re-derives amortised push, owned by big-o #11 and arrays-linked-lists #4 (~100w).
- #5 / #18 — DUP-IN — the circular buffer is described in #5 (Solution 2) and again in full in #18; disruptor and io_uring are mentioned twice (~100w).
- #12 "BFS vs DFS" — DUP-X — owned by phase3/graphs #7/#9; keep the "swap the frontier" punchline (~120w).
- #15 "The Deque" — TANGENT — the ForkJoinPool/Cilk work-stealing aside (~60w).
- #19 history callout — TANGENT (~110w).
- #20 interview callout — TANGENT — the power-of-two `&` precedence trick (~40w).

### phase3/hash-tables.json — TRIM  (total ~3,590 words, est. removable ~700)
- #0 intro — PADDING (~100w).
- #3 "The Hash Function" — TANGENT — MurmurHash/CityHash and Java `h ^ (h>>>16)` mixing (~80w).
- #7 / #8 / #13 — DUP-IN — the Swiss tables, CPython perturbation and load-factor thresholds appear in #7, #8 and #13 (~120w).
- #8 "Load Factor and Rehashing" — DUP-X — re-derives the doubling series owned by big-o #11 (~80w).
- #11 "Worst Case O(n)" — DUP-IN — Java 8 treeification is explained here and again in #13 (~80w).
- #12 "Big-O Summary" — DUP-IN — overlaps diagram #14 and arrays/BST chapters (~60w).
- #18 history callout — TANGENT (~110w).
- #19 interview callout — DUP-IN — repeats the birthday paradox, rehash and DoS points (~60w).

### phase3/trees-heaps.json — HEAVY  (total ~4,200 words, est. removable ~920)
- #0 intro — PADDING — 368w (~180w).
- #2 analogy — PADDING — 282w (~80w).
- #6 "The Degenerate Tree Problem and Self-Balancing Trees" — DUP-X — AVL/Red-Black are owned by balanced-search-trees; keep 2 sentences and a pointer (~200w).
- #17 "Priority Queues" — DUP-X — the Dijkstra/A* detail is owned by phase4/shortest-path-algorithms; the OS scheduler line is filler (~80w).
- #19 "Heap Sort" — TANGENT / DUP-X — owned by phase4/sorting-algorithms; 2 sentences are enough (~120w).
- #20 "Common Mistakes" — DUP-IN — height vs depth repeats #3; recursion depth repeats recursion #7 (~100w).
- #21 history callout — TANGENT (~100w).
- #23 key takeaways — PADDING — 326w (~60w).

### phase3/graphs.json — HEAVY  (total ~3,980 words, est. removable ~970)
- #0 intro — PADDING — 328w: PageRank, netlists and a section list (~150w).
- #2 analogy — PADDING — contraction hierarchies (~80w).
- #9 "Depth-First Search" — TANGENT — forward/cross edge classification and the long "good at" list (~100w).
- #12 / #13 — DUP-IN — Kahn's algorithm is described in full in both sections (~130w).
- #16 "Connected Components" — TANGENT — the SCC uses and the condensation aside (~60w).
- #18 "Weighted Graphs and Dijkstra's Algorithm" — DUP-X — owned by phase4/shortest-path-algorithms #5/#7; keep the "BFS→Dijkstra" bridge and the choose-which table (~220w).
- #20 history callout — TANGENT — Königsberg, Zuse, Trémaux (~130w).
- #7 "BFS" — PADDING — the 8-item practical-uses list (~40w).

### phase3/tries.json — HEAVY  (total ~3,790 words, est. removable ~1,070)
- #0 intro — DUP-IN / TANGENT — the history and app list repeat #13 and #18 (~160w).
- #2 analogy — PADDING — 261w (~100w).
- #3 "Anatomy of a Trie Node" — PADDING — the "what the root is not" and empty-string paragraphs (~100w).
- #11 "Compressed Tries and Radix Trees" — TANGENT — TST, DAWG, Lucene FST and Linux fib_trie (~150w).
- #13 "Real-World Applications" — TANGENT / PADDING — 408w: genome FM-index, phone book, compiler tables (~200w).
- #14 "Trie vs Hash Map vs BST" — DUP-IN — the memory reality check repeats #7 (~60w).
- #17 "Common Mistakes" — DUP-IN — search vs startsWith and node-count repeat #4/#7 (~120w).
- #18 history callout — TANGENT (~110w).
- #20 key takeaways — PADDING (~60w).

### phase3/union-find-disjoint-set.json — HEAVY  (total ~3,060 words, est. removable ~870)
- #0 intro — DUP-IN / PADDING — the α(n) power-tower detail repeats #9; the app list repeats #14 (~130w).
- #2 analogy — PADDING — 250w (~80w).
- #9 "Why O(α(n))?" — TANGENT — the threshold table and the proof history (Hopcroft-Ullman, Fredman-Saks); "≤4, say near-constant" is enough (~150w).
- #11 "Kruskal's Minimum Spanning Tree" — DUP-X — owned by phase4/minimum-spanning-tree #5/#6 (which also covers Union-Find); keep 2 lines (~170w).
- #14 "Other Applications and Variants" — TANGENT — percolation, image segmentation, offline LCA, link-cut trees (~150w).
- #15 / #10 / #19 — DUP-IN — "doesn't work for directed graphs" is said 4 times (~80w).
- #18 history callout — DUP-IN / TANGENT — repeats #9's proof history (~110w).

### phase3/balanced-search-trees.json — HEAVY  (total ~4,270 words, est. removable ~1,200)
- #0 intro — PADDING — a 6-point "by the end you will understand" list (~150w).
- #3 "Why Height Is Everything" — DUP-IN / DUP-X — degeneration is repeated from intro #0 and trees-heaps #6; the hash-flooding aside is owned by hash-tables #11 (~120w).
- #5 "AVL Trees" — TANGENT — the four rotation cases step by step, when #17 itself says you won't implement them (~150w).
- #8 "Red-Black Trees" — TANGENT — the uncle-colour insert fix-up and double-black delete (~180w).
- #10 "AVL vs Red-Black" — DUP-IN — the height numbers repeat #8; the Linux/TreeMap list repeats #18 (~100w).
- #14 "B+ Trees" — DUP-X — the InnoDB clustered/secondary-index paragraph is owned by phase7/database-storage-internals #6 (~120w).
- #18 "Real-World Relevance" — DUP-IN — re-lists the kernel scheduler, TreeMap and DB indexes from #10/#14 (~150w).
- #19 LSM callout — DUP-X — owned by phase7/database-storage-internals #8/#19 (~70w).
- #20 history callout — TANGENT (~90w).
- #22 key takeaways — PADDING — 332w (~70w).

### phase3/segment-and-fenwick-trees.json — HEAVY  (total ~4,080 words, est. removable ~1,000)
- #0 intro — PADDING — 347w with a section list (~170w).
- #2 analogy — PADDING (~60w).
- #10 "The Fenwick Tree" — DUP-X — re-explains two's complement `-i`, owned by phase1/number-encoding #5 (~50w).
- #15 "Common Variants and Extensions" — TANGENT — 2D, persistent, Segment Tree Beats, merge-sort tree with fractional cascading; competitive-programming depth (~280w).
- #16 "Real-World Applications and Historical Context" — TANGENT — the Bentley/Klee, Ryabko and LIS-via-BIT history (~180w).
- #17 "Common Pitfalls" — PADDING — the non-commutative and query(0) items (~100w).
- #19 "Why O(log n) — a deeper look" — DUP-IN — re-proves the 4 log n bound already given in #5 (~110w).
- #21 key takeaways — PADDING (~50w).

### phase3/bloom-filters.json — HEAVY  (total ~3,920 words, est. removable ~1,170)
- #0 intro — PADDING / DUP-IN — 456w; the web-crawler sizing and the 9.6-bit numbers are repeated in #5 and #11 (~250w).
- #2 analogy — PADDING — 253w (~60w).
- #8 / #10 — DUP-IN — cuckoo filters are described in both (~100w).
- #10 "How Close to Optimal" — TANGENT — XOR, binary-fuse and ribbon filters (~80w).
- #11 "Real-World Applications" — TANGENT / PADDING — 564w: the Safe Browsing history, networking/Bitcoin BIP 37 and the Medium 2015/2025 story; keep crawler, SSTable and cache-penetration (~250w).
- #13 "Hash Function Quality Matters" — DUP-IN — double hashing is explained in #7, twice in #13 and again in the takeaways; the `>>> 0` warning is repeated (~120w).
- #15 "Common Misconceptions" — PADDING — the trivial edge cases (empty filter, all-k collide) and "FPR doesn't degrade over time" (~150w).
- #16 history callout — TANGENT — 174w (~150w).

### phase3/lru-lfu-cache.json — HEAVY  (total ~3,750 words, est. removable ~900)
- #0 intro — PADDING — 388w; Belady is repeated in #17 (~180w).
- #2 analogy — PADDING — 274w (~80w).
- #3 "Why O(1) Demands Two Data Structures" — DUP-X — doubly vs singly linked is owned by arrays-linked-lists #10 (~60w).
- #5 "The Sentinel Node Pattern" — PADDING — the before/after code narration (~80w).
- #15 "Real-World Systems" — DUP-X — the Redis eviction-policy list is owned by phase7/caching-and-search-stores #6; CPU/OS replacement by phase1/memory-hierarchy and phase5/virtual-memory #13 (~180w).
- #16 "Edge Cases" — DUP-IN — "update must move to MRU" is stated twice in the section; the Map shortcut repeats #8 and #18 (~120w).
- #17 history callout — TANGENT (~110w).
- #18 interview callout — DUP-IN — re-states #3/#5/#10 (~60w).

## phase6

### phase6/osi-tcp-ip.json — HEAVY  (total ~4,780 words, est. removable ~1,800)
- #0 intro — PADDING — 375w (~170w).
- #3 "The Seven OSI Layers in Depth" — TANGENT — 704w; the L1 media list, LLC/MAC sub-layers, BGP-at-which-layer aside, L5/L6 detail (~200w).
- #5 "The TCP/IP Model" — DUP-X — the QUIC paragraph is owned by tcp-udp #19 (~80w).
- #9 "TCP vs UDP" — DUP-X — 437w re-teaching the handshake, flow/congestion control and UDP uses, all owned by tcp-udp #5/#9/#10/#15/#20 (~330w).
- #11 "IP Addressing, Subnets, and Routing" — DUP-X — NAT, CIDR, BGP and TTL are owned by ip-routing (~270w).
- #13 "Ports, Sockets, and the Multiplexing Problem" — DUP-X — owned by tcp-udp #17 (same ranges, 4/5-tuple) (~200w).
- #15 "L4 vs L7 Load Balancers" — DUP-X — owned by phase8/load-balancing #4/#18 (~250w).
- #16 history callout — TANGENT — the QUIC adoption stats repeat #5 (~120w).
- #17 misconceptions — DUP-X — the TIME_WAIT paragraph is owned by tcp-udp #13 (~120w).
- Note: once the transport, IP and LB sections are pointers, what's left (layers, encapsulation, debugging) is the chapter's real value.

### phase6/ip-routing.json — HEAVY  (total ~4,770 words, est. removable ~1,530)
- #0 intro — PADDING — 339w (~150w).
- #2 analogy — PADDING — 320w, four sub-analogies (~100w).
- #3 "IPv4 Address Structure" — TANGENT — the classful A/B/C history (~100w).
- #5 "RFC 1918 Private Addresses" — DUP-IN — link-local/APIPA repeats #3 (~60w).
- #7 "CIDR Subnetting" — TANGENT — VLSM and the aggregation rules (~60w).
- #9 "Routing Tables and Longest Prefix Matching" — TANGENT — RIB/FIB, TCAM line rates and the Cisco administrative-distance table (~150w).
- #11 / #12 vs walkthrough #14 — DUP-IN — the NAT 5-step mechanism and the on-link/default-gateway decision are repeated nearly word for word by the walkthrough; cut the numbered steps from #12 (~200w).
- #15 "Interior Routing Protocols: OSPF" — TANGENT — 342w: LSAs, OSPF cost formula and reference bandwidth, areas, RIP; a backend engineer needs 2 sentences (~250w).
- #16 "BGP" — TANGENT — the 7-step decision-attribute list and the vendor weight note; keep "policy, not distance" and hijacking (~200w).
- #19 "IPv6" — PADDING — the cloud/K8s dual-stack paragraph and the SLAAC detail (~100w).
- #20 history callout — TANGENT (~110w).

### phase6/tcp-udp.json — TRIM  (total ~5,320 words, est. removable ~900)
- #0 intro — PADDING — 327w; paragraphs 2–3 preview #5–#15 (~130w).
- #2 analogy — PADDING (~60w).
- #3 "The TCP Segment" — PADDING — field-by-field detail (data offset, URG/ECE/CWR) (~80w).
- #8 "Reliability" — TANGENT — RACK-TLP (~50w).
- #9 "Flow Control" — TANGENT — silly window syndrome and Clark; keep Nagle/TCP_NODELAY (~60w).
- #10 "Congestion Control" — TANGENT — the 1986 collapse story (repeated in #21), BBR versions, ECN/L4S (~130w).
- #17 "Port Numbers and Socket Pairs" — DUP-X — the NAT paragraph is owned by ip-routing #12 (~90w).
- #19 "QUIC and HTTP/3" — DUP-X (partial) — the HTTP/2 head-of-line set-up and the adoption stats are owned by http-dns #10 (~100w).
- #20 "Choosing TCP vs UDP" — DUP-IN — the UDP use list repeats #15 (~80w).
- #21 history callout — TANGENT (~110w).
- Note: the walkthrough (#14) covers handshake → slow start → loss → rwnd=0 → close. The prose sections are still deeper, so only small trims are needed there.

### phase6/http-dns.json — HEAVY  (total ~5,560 words, est. removable ~2,090)
- #0 intro — PADDING — 300w (~120w).
- #2 / #3 vs walkthrough #5 — DUP-IN — the phone-book analogy, the hierarchy prose and the walkthrough all walk root→TLD→authoritative and the TTL-lowering lesson; keep one prose pass plus the walkthrough (~250w).
- #6 "DNS Record Types in Practice" — TANGENT — SOA, SRV, CAA and PTR detail (~120w).
- #14 "TLS: How HTTPS Actually Secures Traffic" — DUP-X — the TLS 1.3 handshake, forward secrecy, ECH and PQ key exchange are owned by phase16/tls-and-https-internals #10/#13 (listed in the overlap map); keep ~150w (~350w).
- #16 "HTTPS in Production" — DUP-X — the cookie flags are owned by phase16/authentication-and-authorization #16; TLS termination by phase8/load-balancing #12 (~150w).
- #18 "WebSockets" — DUP-X — owned by phase17/websockets-and-sse #6/#15 (~220w).
- #20 "REST Design" — DUP-X — owned by phase8/api-design-styles #3 (~170w).
- #21 CORS callout — DUP-X — owned by phase17/http-caching-cookies-cors #12/#13/#15 (~140w).
- #22 interview callout — DUP-IN — repeats fetch/res.ok, 401/403, TTL, CNAME apex and 0-RTT from #7/#12/#6/#14 (~120w).
- #23 key takeaways — PADDING — 324w; the WebSocket and HTTPS bullets go once their sections become pointers (~80w).
- #12 / #13 — DUP-IN (minor) — the retry rules appear in #12, #13 and #11 (~70w).

---

## Batch summary
- Verdicts: 0 OK, 8 TRIM, 20 HEAVY. About 29,000 of ~118,000 prose words (~25%) could go.
- Worst 3: **phase1/program-execution** (~49%: it re-teaches phase13 compilers/AST, phase2 stack/heap and phase2 GC); **phase6/osi-tcp-ip** (~38%: it re-teaches tcp-udp, ip-routing, ports and phase8 load balancing); **phase6/http-dns** (~38%: TLS, CORS, WebSockets and REST are each owned elsewhere, and DNS resolution is told three times next to its walkthrough).
- Cross-chapter pattern 1: **early "survey" chapters re-teach later owner chapters in full** (program-execution → phase13; osi → tcp-udp, ip-routing and phase8; memory-hierarchy → phase5 virtual memory; graphs and union-find → phase4 Dijkstra/Kruskal; recursion → trees traversal). Amortised doubling is re-derived in 4 phase3 chapters.
- Cross-chapter pattern 2: **the same padding in all 28 chapters**: a history callout (~100–170w), an intro ending in a section list, 200–320w analogies, and takeaways + interview callout + misconceptions re-stating each other. That alone is about 300–500w per chapter.
- Cross-chapter pattern 3: **depth tilted away from the target role**: JVM/Go/Rust GC, OSPF/BGP internals, AVL/RB fix-up cases, segment-tree variants and CMOS transistor counts get a lot of space. Ruby's GC, which the reader needs for Rails, isn't covered.
