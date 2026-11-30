# Pass 2 — one owner per concept — batch-a (phase1, phase2, phase3, phase6)

Resume note: `git diff` showed no partial work in batch-a phases from the killed run, so everything below is this run.
24 chapters edited (EN + vi in lockstep, vi `sourceHash` refreshed, EN `readTime` recomputed). Each file validated on its own:
`validate-content` 1 topic / 0 errors / 0 warnings, `validate-translations` 1/178 / 0 errors / 0 warnings. Nothing committed.

**Total prose: 92,376 → 85,774 words (−6,602, −7%).**

## Per chapter (words before → after)

### phase1
- **binary-and-bits** 2,574 → 2,470 — #15 two's complement + overflow → 1 line + [Number Encoding]. Python-never-overflows fact moved to the owner.
- **number-encoding** 3,755 → 3,604 — #3 place value/2ⁿ → recap + [Binary & Bits] (kept the widths, carry flag and uses); #19 hex → recap (kept −5 = `0xFB`, debugger addresses). Owner #8 gained "Python integers never overflow".
- **cpu-fetch-decode-execute** 3,968 → 3,819 — walkthrough overlap: #5 F1–F4 prose → summary + why PC moves during fetch + latency; #6 ADD control-signal list → points to walkthrough; #12 interrupts → 2 paragraphs + [System Calls, Interrupts & I/O].
- **memory-hierarchy** 3,933 → 3,745 — #13 VM/TLB → hierarchy-angle recap (TLB as one more cache, huge pages, page-fault cost) + [Virtual Memory & Paging].
- **program-execution** 4,563 → 2,680 — survey turned into a map: #2 analogy cut down; #3 lexing, #4 parsing/AST, #6 semantic/IR/opt, #8 interpretation, #10 bytecode, #11 JIT, #13 V8 (Wasm paragraph dropped, still in callout #20), #15 comparison, #16 memory layout, #19 GC each turned into a tight paragraph + owner link (phase13 lexing/AST/compilers, phase22 runtime internals, phase2 stack-heap/GC). The C build→link→load pipeline (#7) and segment layout stayed: they are this chapter's own content. Facts the phase13 owners lack were kept here (see below).

### phase2
- **memory-stack-heap** 3,611 → 3,175 — #11 const-binding → stack/heap angle + [Functions, Scope & Closures] (freeze/Immer kept); #13 GC → recap + [Garbage Collection]; #15 closures → heap-Context angle + link (Lua upvalues moved to owner); #17 call-by-sharing prose → 2 lines + link (code kept).
- **recursion** 3,636 → 3,137 — #4 frame anatomy → link to stack-heap (kept depth limits, `--stack-size`, Python 1,000); #7 traversals → 1 paragraph + [Trees & Heaps] (kept height point); #17 patterns → map with links to divide-and-conquer, sorting, backtracking, graphs.
- **big-o-complexity** 4,243 → 4,050 — #9 per-language sort list → [Sorting Algorithms] (kept McIlroy and driftsort); #14 TCO aside → [Recursion]; #16 Fibonacci and hash-asterisk misconceptions → 1–2 sentences + links.
- **functions-scope-closures** 4,250 → 4,145 — #19 leak catalogue → shared-Context point + resize-listener example + [Garbage Collection]. #10 gained Lua upvalues (moved here from stack-heap).
- **object-oriented-programming** 4,142 → 4,109 — #19 SOLID/patterns previews cut down, with links to phase10/phase9/phase13; expression problem and data-oriented design kept (phase13 lacks them).
- **garbage-collection** 5,014 → 4,958 — #14 Node flag list → 1 paragraph + [Node.js Runtime Internals] (kept `--expose-gc`, which the owner lacks).

### phase3
- **arrays-linked-lists** 3,431 → 3,243 — #4 geometric-series derivation → 1 line + [Big O & Complexity] (growth factors kept); #6 cache lines → recap + [Memory Hierarchy] (kept prefetcher/pointer-chasing and 5–10×).
- **stacks-queues** 2,744 → 2,565 — #3 amortised re-derivation → link to big-o; #12 BFS/DFS → punchline, enqueue/pop subtlety, uses + [Graphs].
- **hash-tables** 3,235 → 3,160 — #8 doubling-series bullets → 1 sentence + big-o link.
- **trees-heaps** 3,803 → 3,546 — #6 AVL/RB detail → 1 paragraph + [Balanced Trees] (kept sortedcontainers, Linux interval trees); #17 Dijkstra/A*/OS-scheduler → 1 paragraph + [Shortest Paths]. **#19 heap sort kept**: phase4/sorting-algorithms has no heapsort walkthrough, so this chapter stays its owner.
- **graphs** 3,657 → 3,515 — #18 Dijkstra step list, Fibonacci heap, Floyd-Warshall prose → BFS→Dijkstra bridge, negative-weight reason (quiz), Bellman-Ford line + link. The decision table was kept.
- **union-find** 2,698 → 2,596 — #11 Kruskal → Union-Find's role + [Minimum Spanning Tree] (the cut property lives there).
- **balanced-search-trees** 3,891 → 3,839 — #3 hash-flooding aside → 1 line + [Hash Tables]; #19 LSM callout → 3 lines + [DB Internals]. #14's InnoDB clustered/secondary-index paragraph kept (phase7 lacks it).
- **segment-and-fenwick-trees** 3,786 → 3,787 — #10 two's-complement explanation now links to [Number Encoding]. Worked example kept; no net saving.
- **lru-lfu-cache** 3,328 → 3,266 — #15 Redis policy list → link to [Caching (Redis) & Search Engines]; CPU and OS replacement → 1 paragraph with links. Kept sampling (default 5), the Morris counter, PLRU/RRIP, InnoDB/PostgreSQL scan resistance and W-TinyLFU/ARC (owners lack them). #3 singly vs doubly linked kept (a quiz depends on it).

### phase6
- **osi-tcp-ip** 4,373 → 3,575 — #5 QUIC → 1 line + [TCP / UDP]; #9 TCP vs UDP → handshake, flow and congestion control, UDP uses + link; #11 IP → NAT, CIDR and routing recap + [IP Addressing & Routing] (TTL/traceroute kept for the quiz; ip-routing lacks them); #13 ports → four-tuple, bind/listen/accept + link; #15 L4/L7 → 2 paragraphs + [Load Balancing]; #16 TIME_WAIT → 1 sentence + link.
- **tcp-udp** 4,709 → 4,662 — #17 NAT paragraph → 1 line + [IP Addressing & Routing] (UDP mapping timeout kept); #19 HTTP/2 HOL set-up and adoption → 1 sentence each + [HTTP, HTTPS & DNS] (kept "a fifth to a third of requests"). Gained: `EADDRNOTAVAIL`/`EADDRINUSE` symptoms (#13) and `CAP_NET_BIND_SERVICE` (#17), moved here from osi.
- **ip-routing** 4,091 → 4,020 — walkthrough overlap: #11 on-link/gateway numbered list → 1 sentence; #12 five NAT steps → 1 sentence pointing at the walkthrough.
- **http-dns** 4,941 → 4,108 — #3 DNS hierarchy prose → who-is-who list (the walkthrough carries the lookup and TTL-lowering story); #14 TLS → HTTP-level points (1-RTT, 0-RTT replay, forward secrecy) + [TLS & HTTPS Internals]; #16 termination and cookie flags → 1 line each + links (mixed content kept); #18 WebSockets → handshake (code kept) + ops gotchas + [WebSockets & SSE]; #20 REST → 5-bullet list + [API Design]; #21 CORS callout → 4 lines + [HTTP Caching, Cookies & CORS].

## Facts for other owners (kept in a batch-a chapter because the owner lacks them)
- **phase13/interpreters-and-compilers** (or lexing-and-parsing), kept in program-execution:
  - lexing speed (a few ms per MB)
  - loop-invariant code motion, register allocation
  - the C preprocessor→assembler→linker→loader pipeline (`ld.so`/`dyld`/`_start`, object files) and PGO
  - tree-walking AWK, computed-goto dispatch, "I/O-bound makes interpretation fine"
  - CPython `LOAD_FAST`/`BINARY_OP` and the 3.11 specializing interpreter
  - speed ranges: 5–50× (bytecode VM without a JIT), 1–3× (JIT vs C)
  - PyPy, YJIT, Project Leyden, Dart AOT+JIT
  - V8 lazy parsing, feedback vector, escape analysis
- **phase5/system-calls-and-interrupts**: RISC-V `ecall` (kept in cpu).
- **phase5/virtual-memory**: 16 KB pages on Apple Silicon; TLB lookup runs in parallel with L1 (kept in memory-hierarchy).
- **phase4/sorting-algorithms**: McIlroy's "killer" pivot inputs and Rust driftsort (kept in big-o). It also has no heapsort algorithm, so trees-heaps #19 stays the heapsort owner.
- **phase7/database-storage-internals**: InnoDB secondary indexes store the PK and need a second lookup (kept in balanced-search-trees #14).
- **phase7/caching-and-search-stores**: `maxmemory-samples` (default 5), Redis LFU's Morris counter, W-TinyLFU (kept in lru-lfu-cache).
- **phase7/database-storage-internals** (buffer pool): InnoDB midpoint insertion (3/8) and PostgreSQL ring buffers (kept in lru-lfu-cache).
- **phase22/nodejs-runtime-internals**: `--expose-gc` (kept in garbage-collection).
- **phase17/websockets-and-sse**: Socket.IO long-polling as the reason for sticky sessions; uneven load after deploys (kept in http-dns).
- **phase8/api-design-styles**: verb-in-URL example, filtering in query params, GETs fired by prefetchers/crawlers, `/api/v2` versioning (kept in http-dns).
- **phase13/programming-paradigms**: expression problem, data-oriented design (kept in OOP #19).
- **phase16/tls-and-https-internals**: mixed content (kept in http-dns #16).
- In-batch note: ip-routing has no TTL/traceroute section (still taught in osi-tcp-ip #11).

## Not done / left for later passes
DUP-IN items that aren't walkthrough overlaps (closers, intros, repeated callouts) and TANGENT depth are pass 3. LRU #3 (singly vs doubly linked) and trees-heaps #19 (heap sort) stayed on purpose; see above.

## Owner facts applied (follow-up pass)
Added to owners (EN + vi in lockstep, sourceHash refreshed, readTime recomputed; each file validated 0/0):
- **phase2/object-oriented-programming**: shared-mutable-object race conditions (#4); "AbstractSingletonProxyFactoryBean" over-modelling (#19).
- **phase2/functions-scope-closures** (#18): `pipe`/`compose`, immutability + Immer/Immutable.js. *Skipped:* referential transparency (already there).
- **phase3/trees-heaps** (#19): "typically 2–3× slower than quicksort". *Skipped:* not stable / cache-unfriendly (already there).
- **phase4/sorting-algorithms**: McIlroy killer adversary (#9); Rust driftsort (#16).
- **phase5/system-calls-and-interrupts** (#2): RISC-V `ecall`.
- **phase5/virtual-memory**: Apple Silicon 16 KB pages (#3); TLB lookup parallel with L1 / VIPT (#6). readTime ~20 → ~21.
- **phase6/http-dns**: TTFB (#8); HTTP/2 per-stream flow control + domain sharding (#10); 1xx incl. `103 Early Hints` (#12).
- **phase6/tcp-udp** (#5): RTT scale LAN → region → intercontinental → satellite.
- **phase9/singleton** (#14): SSR needs a fresh store per request.
- **phase10/testing-cicd** (#17): fail-fast gate ordering named explicitly.
- **phase12/turing-machines-computability** (#10): countable programs vs uncountable functions. readTime ~17 → ~18.
- **phase13/programming-paradigms**: data-oriented design (#14); expression problem (#18). readTime ~17 → ~18.
- **phase13/interpreters-and-compilers**: lexing speed + AWK (#3); computed goto, `LOAD_FAST`/`BINARY_OP` (#5); C preprocessor→compiler→assembler→linker→loader (`ld.so`/`dyld`/`_start`), LICM, register allocation, PGO (#10); speed ranges 1–3× / 5–50× and the I/O-bound point (#12); Leyden, V8 lazy parsing, TurboFan escape analysis, PyPy/YJIT/Dart (#14); V8 feedback vector (#15). *Skipped:* specializing interpreter (already there). readTime ~19 → ~20.
The source chapters were not touched, so the facts are still duplicated there; later passes can trim them.
