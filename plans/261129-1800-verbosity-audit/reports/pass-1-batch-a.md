# Pass 1 — batch-a (phase1, phase2, phase3, phase6)

Scaffolding trim per pass-1-scaffolding-trim-brief.md. Prose words = section content + explanation + items (code fences excluded). EN and vi overlays edited in lockstep; sourceHash and readTime updated.

| Chapter | Before | After | Cut |
|---|---|---|---|
| phase1/week1-how-computers-work-binary-and-bits.json | 2839 | 2574 | intro roadmap (para + sentence), history callout, interview callout cut to the n&(n-1) trick |
| phase1/week1-how-computers-work-cpu-fetch-decode-execute.json | 4178 | 3968 | intro roadmap + level note, analogy scale-up paragraph, ENIAC history callout cut to the von Neumann/Harvard fact |
| phase1/week1-how-computers-work-logic-gates-boolean-algebra.json | 3072 | 2884 | intro section list, Shannon history callout (fact kept in intro), interview callout cut to XOR-swap gotcha + short-circuit; restored XOR self-inverse sentence for quiz Q9 |
| phase1/week1-how-computers-work-memory-hierarchy.json | 4041 | 3933 | intro section list, analogy closing paragraph (numbers callout and debugging tip kept: new facts) |
| phase1/week3-data-representation-character-encoding.json | 4666 | 4361 | intro roadmap paragraph, analogy cut to codebook vs transmission-format mapping, checklist callout cut to the two points not in the body (locale case-mapping/sorting, validate UTF-8 at the boundary) |
| phase1/week3-data-representation-number-encoding.json | 4052 | 3755 | intro roadmap paragraph, clock/calculator analogy cut from 266w to ~110w, interview checklist cut to the two points not in the body (overflow in buffer-size maths, IEEE ±0) |
| phase1/week3-data-representation-program-execution.json | 4888 | 4563 | intro roadmap paragraph, 4-option analogy cut from 264w to ~120w, tips callout drops 3 items restating the V8/stack sections and takeaways |
| phase2/big-o-complexity.json | 4569 | 4243 | intro roadmap + Bachmann/Knuth sentence (dup of history callout), phone-book analogy cut from 277w to ~140w (all numbers kept), history callout deleted |
| phase2/functions-scope-closures.json | 4719 | 4250 | intro section list, analogy closure paragraph tightened, 'common mistakes' callout deleted (every item restates a section), takeaways 10 items/408w -> 8 short items |
| phase2/garbage-collection.json | 5463 | 5014 | intro section list, office analogy cut from 267w to ~120w, misconceptions callout keeps the 3 items not taught in a section (null, gc(), bigger heap/OOM), takeaways 10 -> 8 shorter items |
| phase2/memory-stack-heap.json | 3840 | 3611 | intro roadmap sentence + 'JS as lens' paragraph, kitchen analogy cut from 262w to ~120w (cross-language callout and interview answer kept: new facts / quotable answer) |
| phase2/object-oriented-programming.json | 4612 | 4142 | intro history paragraph cut to one sentence + section list removed, analogy cut from 207w to ~115w (no longer walks every pillar), mistakes callout keeps only the 3 gotchas not in the body, takeaways 10 -> 8 shorter items |
| phase2/recursion.json | 3817 | 3636 | intro roadmap sentence, analogy closing paragraph, history callout cut to the recursion = induction point |
| phase3/arrays-linked-lists.json | 3746 | 3431 | intro roadmap paragraph, cinema/treasure-hunt analogy cut from 219w to ~140w, history callout deleted, interview callout drops the 3 items taught in sections (Floyd, middle, dummy head) |
| phase3/balanced-search-trees.json | 4259 | 3891 | intro 'by the end you will understand' list + roadmap sentence, self-levelling shelf analogy cut from 257w to ~125w, history callout deleted |
| phase3/bloom-filters.json | 3913 | 3299 | intro paragraph pre-teaching the bit-array mechanics of #3 + Bloom 1970 history sentences, bouncer analogy cut from 253w to ~125w, 3 trivial edge cases/restating misconceptions, history callout deleted |
| phase3/graphs.json | 3970 | 3657 | intro roadmap paragraph, analogy extension paragraph, history callout cut to the Euler/Eulerian-path fact |
| phase3/hash-tables.json | 3578 | 3235 | intro roadmap paragraph, labeller analogy cut from 219w to ~120w, history callout deleted, interview callout keeps Map-vs-{} and JSON.stringify key-order gotchas |
| phase3/lru-lfu-cache.json | 3739 | 3328 | intro roadmap sentence + 'by the end' paragraph, chef analogy cut from 274w to ~125w, duplicate 'update must move to MRU' edge case merged (test case kept), history callout cut to working-set/Clock facts, interview callout drops 3 bullets restating sections/takeaways |
| phase3/segment-and-fenwick-trees.json | 4070 | 3786 | intro section list, org-chart analogy cut from 232w to ~120w, 'deeper look' callout (re-proves the bound from #5) cut to the concrete n=10^6 numbers, takeaway that re-lists the pitfalls dropped |
| phase3/stacks-queues.json | 3210 | 2744 | intro roadmap + 'by the end' paragraphs, plate/ticket analogy cut from 260w to ~115w, history callout deleted, interview callout keeps the shift()/head-pointer trap and the `&` precedence gotcha |
| phase3/trees-heaps.json | 4182 | 3803 | intro roadmap paragraph, family-tree/tournament analogy cut from 282w to ~130w, height-vs-depth mistake (restates #3), history callout cut to the heap-name-collision note, takeaway restating 'heap is not sorted' dropped |
| phase3/tries.json | 3778 | 3355 | intro history/app-list paragraph, nested-cabinet analogy cut from 261w to ~130w, two misconceptions restating #4/#7, history callout deleted |
| phase3/union-find-disjoint-set.json | 3054 | 2698 | intro app-list paragraph and power-tower detail (taught in #9), town-merger analogy cut from 250w to ~120w, duplicate 'directed graphs' mistake and interview bullet, history callout cut to the optimality (lower-bound) fact |
| phase6/http-dns.json | 5220 | 4941 | intro roadmap sentence, phone-book analogy cut from 231w to ~125w, interview callout keeps only the TTL-timing and WebSocket-proxy points (others are taught in #6/#12/#13/#14), DNS-details takeaway restating #7 dropped |
| phase6/ip-routing.json | 4436 | 4091 | intro roadmap sentence, postal-code analogy cut from 320w to ~135w (NAT and BGP sub-analogies dropped — those sections explain them), history callout deleted |
| phase6/osi-tcp-ip.json | 4774 | 4373 | intro roadmap sentence, postal analogy cut from 253w to ~135w, history callout deleted (OSI-vs-TCP/IP point already in intro, QUIC in #5), interview half of the debugging callout (restates takeaways) dropped |
| phase6/tcp-udp.json | 4905 | 4709 | intro roadmap sentence, registered-mail/leaflets analogy cut from 204w to ~120w, history callout cut to the 'why TCP and IP were split' fact |

**Total: 115590 → 106275 words (−9315, −8.1%).**

## Deliberately kept

- Callouts holding facts not in the body: memory-hierarchy latency numbers + debugging tip, number-encoding subnormals, character-encoding normalization forms, memory-stack-heap cross-language callout, program-execution Wasm callout, arrays JS-Array internals, trees-heaps JS-has-no-heap warning, balanced-trees LSM callout, ip-routing cloud essentials, http-dns CORS callout.
- Interview callouts that give a crisp, quotable answer (stack vs heap, Big-O interview strategy, OOP interview angles, tries/graphs/trees pattern recognition, Bloom filter Q&A, balanced-trees design guide, segment-tree identity elements).
- History callouts cut to one fact instead of deleted when the fact is knowledge: von Neumann vs Harvard, recursion ≈ induction, Euler/Eulerian path, union-find α(n) lower bound, working-set/Clock (LRU), why TCP and IP split, heap naming collision.
- Misconception sections kept except items restating a section; DUP-X re-teaching and TANGENT depth left for later passes.

## Checks

- validate-content phase1/ phase2/ phase3/ phase6/: 28 topics, 0 errors, 0 warnings.
- validate-translations vi (same): 28 topics, 0 errors, 0 warnings.
- Quiz scan: every quiz question/answer term that appeared only in removed text was checked; one gap (XOR self-inverse, logic-gates Q9) restored.
