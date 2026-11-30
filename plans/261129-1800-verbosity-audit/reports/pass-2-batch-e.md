# Pass 2 — batch-e (phase9, phase10, phase24): one owner per concept

The resume check found no partial work in these phases, so every edit below comes from this run.
EN and vi were edited together, using the same section indexes and the same links. The vi `sourceHash` and EN `readTime` were refreshed for each file. Each file was validated on its own: every one reports 1 topic, 0 errors and 0 warnings, and for vi it reports 1/178 topics. Nothing is committed.

**Total prose: 53,204 → 51,634 words (−1,570), across 14 chapters.**

## Per chapter

| Chapter | Words | What changed → owner link |
|---|---|---|
| phase9/strategy #10 | 2320 → 2192 | Strategy-vs-Command stays here, as owner. The vs-Template-Method and vs-State parts are now 2–3-sentence recaps → [Template Method] #9 and [State] #10, which are now the owners of those pairs. Added the "Command is stateful/disposable" fact. |
| phase9/command #12 | 2970 → 2912 | The vs-Strategy part is now a recap → [Strategy]. vs-Memento is cut to 2 sentences. |
| phase9/decorator #10 | 2789 → 2709 | vs-Inheritance and vs-Strategy are kept, since this chapter owns them. vs-Proxy, vs-Adapter and vs-Composite are now 1–2 sentences each → [Proxy], [Adapter], [Composite]. The decorator-vs-adapter sentence is kept because a quiz question needs it. |
| phase9/proxy #8, #15 | 3526 → 3505 | #8: the general caching material (TTL/LRU, invalidation, write-through/behind) is now a recap → [Caching (Redis) & Search Engines]. Kept: key design, single-flight (a quiz needs it), mutable results, write-around. #15: vs-Facade and vs-Adapter are merged into one line → [Adapter]/[Facade]. Moved in from decorator: the GoF "client composes the stack" point and the Spring AOP line-blur point. |
| phase9/design-patterns-in-the-wild #6, #15, #17 (survey) | 3789 → 3510 | #17: the when/when-not lists are now a map, one line plus a link per pattern. Chain of Responsibility keeps its full rule because it is taught only here. #15: the problem/pattern paragraphs are now a recap → [Builder]. Kept: the TypeORM participants, "fluent ≠ Builder" and Active Record vs Builder, since the Builder chapter lacks them. #6: the generic definitions of Singleton, Command and Observer are trimmed, with chapter links. The SSR caveat is kept. |
| phase9/anti-patterns-and-tradeoffs #3, #8, #13 (survey) | 3482 → 3381 | #3: the general Singleton costs are now a recap → [Singleton]. Kept: mutation invisibility and the God-Object/SRP point. #8: the Builder trap is down to one sentence → [Builder]. #13: Rule of Three is shortened → [Refactoring Techniques]. The exception "extract at two when the axis is certain" is kept. |
| phase10/refactoring-techniques #8, #15, #16 | 3812 → 3728 | #8: the strategy-map explanation is now recast as Replace Conditional with Polymorphism → [Strategy]. #15: Parallel Change and Branch by Abstraction are now a recap → phase24 tech-debt. The strangler-fig definition is kept because a quiz needs it. The Don Roberts attribution was added to Rule of Three. #16: the tech-debt paragraph is now a recap → phase24 tech-debt. |
| phase10/debugging-strategies #11 | 4204 → 4028 | Log levels, correlation and OpenTelemetry, and the aggregator list are now a recap → [Logging & Distributed Tracing]. The debugging-specific "what to log" paragraph and the follow-one-request paragraph are kept, since a quiz depends on them. |
| phase10/software-architecture-styles #10, #11, #14, #17 | 4157 → 3630 | #10: the four-context Product walkthrough is now one paragraph (the quiz data is kept). The subdomain paragraph is now a link → phase24 DDD. The bounded-context definition, the ACL and the strategic-pattern list are kept. #11: the tactical list is now one-liners → phase24 DDD. #14: delivery, dual write and ordering are now one paragraph → [Message Queues & Streaming], [Microservice Patterns]. #17: the pros and cons lists are now one paragraph → [Architecture Patterns]. The modular-monolith default is kept. |
| phase10/agile-and-process #9, #14 | 4174 → 3962 | #9: the Booch/Beck history, the CI/CD/CD definitions and the pipeline list are now recaps → [Testing & CI/CD]. Kept: the CI contract and the broken-build rule, trunk-based development, and fail fast (quizzes need these). #14: the DORA metric list is now a link. Kept: "don't rank engineers" and SPACE. |
| phase24/conflict-resolution #13 | 5299 → 5294 | The Bezos one-way/two-way door explanation is now an inline pointer → [Design Docs & Technical Decisions]. The Kafka application stays. |
| phase24/tech-lead-skills #19 | 4322 → 4330 | The pre-wire bullet now links to design-docs #13. #11 (review culture) was left as is: it takes a lead's angle. |
| phase24/domain-driven-design #13 (owner) | 4227 → 4269 | Added the domain service and factory facts, which were cut from phase10 #11. |
| phase24/technical-debt #11 (owner) | 4133 → 4184 | Added Parallel Change (expand → migrate → contract), which was cut from refactoring #15. |

Pair comparisons now owned by the richer chapter, so they were not trimmed:
- state #10 (State vs Strategy)
- template-method #9 (TM vs Strategy, including the table)

Not changed:
- **The wild #2 analogy:** about 100 words that map Redux onto the chapter's own case.
- **The anti-patterns #13 thresholds list:** one line per pattern already, and it is the survey's own cost-benefit content.

Two phase24 files show a large `readTime` drop (domain-driven-design ~25 → ~21 and technical-debt ~26 → ~21) even though their text grew. Neither had been through pass 1, so their old values were not word-based. The formula now gives the lower values.

## Facts for other owners

- **phase7/caching-and-search-stores:** it has no **write-around** strategy (writes go to the store and the cache entry is invalidated, so the next read repopulates it). This is kept in proxy #8.
- **phase8/architecture-patterns #6** (monolith vs microservices): it lacks four points, kept in software-architecture-styles #17:
  - **team autonomy** (a team owns a service end-to-end, including its on-call)
  - distributed transactions need **sagas or 2PC**
  - joins are replaced by data replication or denormalisation
  - **contract testing** across services
- **phase9/singleton** (same batch, not edited): it has no SSR caveat that a "singleton" store must be created per request. This is kept in design-patterns-in-the-wild #6.
- **phase10/testing-cicd** (same batch, not edited): its pipeline section does not name the **fail-fast** gate-ordering principle. This is kept in agile #9.
