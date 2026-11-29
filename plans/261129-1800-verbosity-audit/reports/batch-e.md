# Verbosity audit — batch-e (phase9, phase10, phase24)

Word counts are prose only (intro/analogy/explanation/callout content, code-example explanations, diagram captions, key takeaways); code and mermaid excluded. Section numbers are `sections[]` indexes.

## phase9 — Design Patterns

### phase9/singleton.json — TRIM  (total ~3,600 words, est. removable ~470)
- #0 intro — PADDING — the "This chapter covers…" paragraph and the preview of the three JS forms repeat #5/#7; cut ~120.
- #2 "The Head of State" — PADDING — the third paragraph re-explains coupling, which #14 covers; halve it (~80).
- #13 "Real Frameworks and Libraries That Use Singleton" — TANGENT — Redux, Angular and React Query are frontend; keep Prisma, `process` and Winston (~100).
- #17 GoF history callout — TANGENT — book trivia and the double-checked-locking history; drop or keep one line (~70).
- #18 tip callout — DUP-IN — the "When to use" and "Frameworks" lists restate #13/#14 (~100).

### phase9/factory-method.json — TRIM  (total ~3,650, removable ~410)
- #0 intro — PADDING — the framework name-drops and the closing "In this chapter you will study" list (~130).
- #6 / #15 — DUP-IN — the "any method named createX is not Factory Method" misconception appears in both; keep it once (~70).
- #14 "Real Frameworks" — TANGENT — the Angular deprecation note and the React 19 element-internals aside (~90).
- #12 "TypeScript: Typing…" — PADDING — the third registry-typing variant repeats the TS block at the end of #10 (~60).
- #18 tip — DUP-IN — the last two lines repeat the framework list from #14 (~60).

### phase9/abstract-factory.json — TRIM  (total ~3,650, removable ~610)
- #0 intro — PADDING — the "What you will understand after this chapter" paragraph (~70).
- #8 "TypeScript Implementation" — PADDING — 213 words that mostly say "the compiler enforces it"; #9 already shows this (~110).
- #13 "Common Misconceptions" — DUP-IN — misconceptions 1 and 2 make the same point (no abstract classes needed), and #14 repeats it again (~120).
- #10 "Family Consistency Guarantee" — PADDING — four example domains where two would do (~80).
- #16 "Real-World Frameworks" — TANGENT — Angular TestBed, JDBC (Java) and the MUI counter-example; keep the React renderer and ORM dialects (~150).
- #17 history callout — TANGENT — GoF 1994, Motif and the "Kit" name (~80).

### phase9/builder.json — TRIM  (total ~3,850, removable ~660)
- #0 intro — DUP-IN — the participants paragraph repeats #4 and the library list repeats #16 (~110).
- #2 deli analogy — PADDING — two paragraphs where one would do (~80).
- #4 "Fluent API mechanics in depth" — PADDING — explains `return this` at length (~80).
- #7 "Immutability" — PADDING/TANGENT — the thread-safety paragraph and the React.memo/Reselect aside (~100).
- #10 "Director" — TANGENT — the Webpack/CRA preset "Director equivalents" (~40).
- #17 history callout — TANGENT — the RTF reader, Fowler/Evans 2005 and jQuery (~130).
- #18 tip — DUP-IN — the when/when-not lists restate #12 (~120).

### phase9/adapter.json — TRIM  (total ~3,350, removable ~500)
- #0 intro — PADDING — the "This chapter covers every aspect" paragraph (~70).
- #2 power-adapter analogy — PADDING — four paragraphs, and the last two restate the first two (~110).
- #3 "The Four Participants" — PADDING — each role is over-explained and the takeaways repeat them (~80).
- #19 tip "In the wild — quick reference" — DUP-IN — repeats #14 line for line (~80).
- #18 "When to Use" — PADDING — the three-condition list plus six scenarios; halve it (~80).
- #17 history callout — TANGENT (~80).

### phase9/decorator.json — TRIM  (total ~3,200, removable ~580)
- #0 / #3 / #4 — DUP-IN — the 2^N subclass-explosion maths appears in the intro, #3 and the diagram (~80).
- #0 intro — DUP-IN — the framework list repeats #12 (~60).
- #10 "Decorator vs Inheritance vs Strategy" — DUP-X — the Proxy/Adapter/Composite/Strategy comparisons are re-taught in adapter #12, proxy #15 and strategy #10; keep two sentences each (~150).
- #12 "Decorator in Real Frameworks" — TANGENT — Python decorators, Spring AOP and Java I/O streams; keep Koa, Nest and Axios (~150).
- #16 TC39 decorators callout — TANGENT — spec-stage and engine-support detail; keep "`@` syntax ≠ pattern, Nest uses legacy" (~80).
- #18 tip — DUP-IN — repeats #8/#14 (~60).

### phase9/facade.json — TRIM  (total ~3,000, removable ~450)
- #0 intro — DUP-IN/PADDING — the examples paragraph repeats #13 and the closing "In this chapter we will cover" list (~110).
- #3 "The Three Participants" — PADDING (~70).
- #5 "Facade vs God Object" — DUP-IN — the same failure mode is covered fully in #12 (~70).
- #13 "Real Frameworks" — TANGENT — React Query/SWR (~50).
- #16 history callout — TANGENT (~80).
- #17 tip "Red flags" — DUP-IN — repeats #12's signs list (~70).

### phase9/proxy.json — HEAVY  (total ~4,250, removable ~1,200)
- #0 intro — DUP-IN — the four-variant list and the Vue/Hibernate/gRPC list preview #5–#17 (~150).
- #2 analogy — PADDING — three analogies (teller, spokesperson, CDN); one is enough (~100).
- #3 "The Four Participants" — PADDING (~60).
- #8 "Caching Proxy" — DUP-X — the cache key, TTL/LRU, stampede/single-flight and write-through/around/behind material is owned by phase7/caching-and-search-stores #5/#10/#12 and phase8/caching-and-cdn; recap in about 3 lines (~150).
- #10 "Remote Proxy" — TANGENT — the browser service-worker paragraph (~80).
- #12 "JavaScript's Built-in Proxy" — TANGENT — the Vue 3 and MobX reactivity paragraphs (frontend); keep the traps, revocable proxies and the mechanism-vs-intent point (~120).
- #15 "Proxy vs Decorator" — DUP-X — the vs-Facade, vs-Adapter and vs-middleware comparisons repeat adapter #12 and decorator #10 (~120).
- #17 "Real-World Framework Usage" — TANGENT — Hibernate/JPA (Java), Vue `ref()` internals and Python `__getattr__`/SQLAlchemy; a Rails example (Active Record association proxies) would serve better (~200).
- #18 history callout — TANGENT — 1984 RPC, ES Harmony, AngularJS dirty checking (~110).
- #19 tip — DUP-IN — the "Gotchas" list repeats #14 and #17 (~120).

### phase9/composite.json — TRIM  (total ~2,850, removable ~560)
- #0 intro — DUP-IN — the "Where you already see this" list repeats #12 (~60).
- #3 "The Four Participants" — PADDING (~70).
- #7 "TypeScript" — DUP-IN — re-explains safe vs transparent from #4 (~80).
- #10 "Recursive Traversal Patterns" — PADDING — seven traversal examples (Count, Depth and Reduce overlap); three would do (~100).
- #12 "Real-World Frameworks" — TANGENT — Java Swing, Three.js, GNU Make/Gradle, Apache POI and React Fiber; keep the DOM and the query-builder expression trees (~180).
- #15 origin callout — TANGENT (~70).

### phase9/observer.json — HEAVY  (total ~3,350, removable ~830)
- #0 intro — PADDING/DUP-IN — the framework list (repeated in #16, #19 and #20) and the "This chapter covers" paragraph (~110).
- #2 newsletter analogy — PADDING — the "calling each subscriber" and Redux DevTools paragraphs (~90).
- #6 "Push vs Pull" — DUP-IN — the "Named events" subsection is re-taught in #8 (~60).
- #11 "Memory Leaks" — TANGENT — the React unmount warning history and Angular `takeUntilDestroyed`; keep the Node EventEmitter guidance (~80).
- #13 "Sync vs Async" — TANGENT — the Redux and Vue/MobX paragraphs (~130).
- #14 "Notification Chains" — TANGENT — the Redux and RxJS specifics (~50).
- #16 "Real-World Implementations" — TANGENT — the Redux, RxJS, Vue/MobX, React useEffect and useSyncExternalStore blocks; keep EventEmitter and a one-line DOM mention (~220).
- #19 tip / #20 takeaways — DUP-IN — framework lists repeated a third and fourth time (~90).

### phase9/strategy.json — TRIM  (total ~2,900, removable ~350)
- #0 intro — PADDING — the "In this chapter you will study the pattern from four angles" paragraph (~70).
- #10 "Strategy vs Related Patterns" — DUP-X — vs Template Method, vs Command and vs State are each re-taught in full in template-method #9, command #12 and state #10; pick one owner and point to it (~150).
- #16 history callout — TANGENT (~90).
- #17 tip — DUP-IN — the framework line repeats #12 (~40).

### phase9/command.json — HEAVY  (total ~3,400, removable ~800)
- #0 intro — PADDING — the closing "This chapter will take you" sentence (~50).
- #2 restaurant analogy — DUP-IN — the BullMQ paragraph previews #10 (~80).
- #3 "The Five Participants" — PADDING (~80).
- #5 / #7 — DUP-IN — the Replace-All macro example and the reverse-order undo appear in both; the Emacs/Vim aside is a tangent (~110).
- #10 / #14 / #15 — DUP-IN — event sourcing is explained in #10 and again in callout #15, and DB migrations as Commands appear in both #10 and #14 (~160).
- #12 "vs Similar Patterns" — DUP-X — the vs-Strategy part repeats strategy #10; trim vs Memento (~80).
- #14 "Real-World Framework Applications" — TANGENT — the Redux paragraph (frontend) and the VS Code command system; the outbox paragraph re-teaches phase8/message-queues-and-streaming (~230).
- #16 / #17 — DUP-IN — the when-to-use list and the checklist overlap (~80).

### phase9/state.json — TRIM  (total ~3,200, removable ~560)
- #0 intro — PADDING/DUP-IN — the "This chapter builds the pattern" paragraph; the TCP example repeats callout #17 (~60).
- #10 "State vs Strategy" — DUP-X — re-taught in full from strategy #10; keep two sentences and the swap test (~120).
- #6 / #12 — DUP-IN — guards and entry actions are defined in #6 and again in #12 (~50).
- #15 "When to Reach for XState" — TANGENT — XState is mostly a frontend/UI tool; for this reader a short AASM/state-machine gem note would be better (~130).
- #17 real-world callout — TANGENT — Unity game AI, commercetools, Linux `tcp_states.h` and Redux Toolkit (~150).
- #18 tip — DUP-IN — the misconceptions repeat #9 (~50).

### phase9/iterator.json — TRIM  (total ~3,550, removable ~650)
- #0 intro — PADDING — the "This chapter covers the full picture" list (~60).
- #2 TV-remote analogy — PADDING (~100).
- #3 / #5 — DUP-IN — "generators are both iterator and iterable" and `return()`/`throw()` appear in both (~80).
- #5 — PADDING — the exhaustive built-in iterables list (NodeList, FormData…) (~40).
- #16 "Iterator in Real Frameworks" — TANGENT — TanStack Query, RxJS, Lodash/lazy.js and Python (~150); Iterator Helpers are repeated from #12, #19 and #20 (DUP-IN ~60).
- #18 async/await-via-generators callout — TANGENT — transpiler history (~40).
- #19 tip — DUP-IN — the Iterator Helpers paragraph a fourth time (~40).
- #17 gotchas — PADDING — the for-in vs for-of item (~60).

### phase9/template-method.json — TRIM  (total ~3,250, removable ~610)
- #0 intro — DUP-IN — the framework list repeats #12 and #18 (~60).
- #2 bakery analogy — PADDING — the HttpServlet paragraph (~50).
- #9 "Template Method vs Strategy" — DUP-X — the same comparison is in strategy #10 and factory-method #8; keep the table and drop the surrounding prose (~150).
- #12 "Real Framework Examples" — TANGENT — Java HttpServlet, React class lifecycle and Spring JdbcTemplate; keep Node streams, Sequelize hooks, Jest and Nest (~200).
- #17 history callout — TANGENT (~70).
- #18 tip — DUP-IN — the "Real framework usage" list repeats #12 (~80).

### phase9/design-patterns-in-the-wild.json — HEAVY  (total ~4,300, removable ~1,500)
- #0 intro — PADDING — the "This lesson walks through six real tools… We will also cover" paragraph (~80).
- #2 airport/newspaper analogy — DUP-X — re-explains Observer and Command, which own those ideas (~120).
- #6–#8 Redux — DUP-X/TANGENT — re-teaches the Singleton/Command/Observer chapters through a frontend store (~200).
- #9 "Decorator + Composite + Strategy — React" — TANGENT — HOCs, render props and hooks are frontend; one line pointing to composite/decorator would do (~250).
- #15 "Builder — ORM Query Builders" — DUP-X — builder #12/#13/#16 already teaches knex/TypeORM and "fluent ≠ Builder" (~150).
- #17 "When to Use Each Pattern — and When NOT To" — DUP-X — 436 words re-listing each pattern chapter's when/when-not callout (~350).
- #18 misconceptions — TANGENT/DUP-IN — the HOC item, and "Observer vs EventEmitter" repeats observer #8 (~100).
- #19 "Real Frameworks" — TANGENT — Zustand, Jotai, Vue, Svelte and RxJS; keep Express/Koa, TypeORM/Prisma and Nest (~180).
- #20 history callout — TANGENT (~80).
- Keep: #3 Chain of Responsibility (taught nowhere else), #11 Node streams, #13 Promise as an FSM.

### phase9/anti-patterns-and-tradeoffs.json — HEAVY  (total ~4,250, removable ~1,270)
- #0 intro — PADDING — paragraphs 2 and 4 preview the four anti-patterns and the outcomes (~120).
- #2 architect analogy — PADDING — four sub-analogies (mansion, wine cellar, helipad); one is enough (~120).
- #3 "Singleton as God Object" — DUP-X — the costs (hidden coupling, test isolation, SRP) are re-taught from singleton #14 (~200).
- #8 "Premature Factory" — DUP-X — the Builder-trap paragraph repeats builder #12; plus some padding (~120).
- #9 "Needless Abstraction Layers" — PADDING (~50).
- #13 "Cost-Benefit Model" — DUP-X — the per-pattern thresholds list restates each pattern chapter's tip; the Rule of Three also appears in solid #11 and refactoring #15 (~120).
- #15 "Patterns Done Right" — TANGENT — the React Context and Redux paragraphs (~150).
- #16 / #18 — DUP-IN — the code-review questions and the "heuristics" callout overlap (~80).
- #17 history callout and the #18 AngularJS/jQuery/Spring XML "mistakes" paragraph — TANGENT (~170).
- #19 takeaways — PADDING — 322 words that re-explain each point (~80).

## phase10 — Software Engineering

### phase10/solid-clean-code.json — TRIM  (total ~7,000, removable ~920)
- #0 intro — PADDING/DUP-IN — the Martin/Feathers dates repeat #28, and the fourth paragraph ("SOLID and Clean Code operate at different levels…") is filler (~120).
- #2 Swiss Army knife analogy — PADDING — nine mini-analogies (one per principle plus DRY/KISS/YAGNI); keep the knife image only (~230).
- #6 ISP — TANGENT — the GraphQL/microservices paragraph (~40).
- #7 DIP — DUP-IN — "The inversion explained" restates the opening definition (~80).
- #12 KISS / #13 YAGNI — PADDING — the ternary trap and the currency-converter story (~110).
- #28 history callout — TANGENT — the full provenance of every principle, including Liskov's Turing Award (~140).
- #29 traps callout — DUP-IN — overlaps #30 "How This Comes Up in Interviews" and the takeaways (~100).
- #31 takeaways — PADDING — 395 words (~100).
- Keep: #16 coupling/cohesion, #18 composition over inheritance, #20 Demeter, #22 Rails/Node and #30 interviews are high-value.

### phase10/testing-cicd.json — HEAVY  (total ~5,300, removable ~1,100)
- #0 intro — DUP-IN — paragraphs 2–3 define unit, integration, E2E, CI and CD, and #3/#7/#9/#17 define them again; plus the "This chapter covers" paragraph (~200).
- #2 factory-line analogy — PADDING — 382 words mapping every concept including TDD and CI; halve or cut (~250).
- #9 "End-to-End Tests" — PADDING — browser/Playwright-centric; trim for a backend reader (~100).
- #7 / #11 — DUP-IN — the pyramid cost curve is explained at the end of #7 and again in #11 (~60).
- #12 TDD — PADDING (~100).
- #15 coverage — PADDING — the tool list and four coverage kinds (~60).
- #17 "CI/CD" — TANGENT — the Booch/Fowler history paragraph and the DORA 2019/2021/2023/2024 renaming chronology (~190).
- #20 history callout — TANGENT (~120).
- #21 tip — DUP-IN — over-mocking and "test behaviour" repeat #6 (~60).

### phase10/git-internals.json — TRIM  (total ~4,400, removable ~650)
- #0 intro — DUP-IN — explains DAG acyclicity, refs and the index in detail, then #5/#7/#9 do it again (~150).
- #2 library analogy — PADDING — 331 words re-mapping each object type (~180).
- #5 DAG — DUP-IN — acyclicity explained a third time, and reftable mentioned twice (here and #7) (~80).
- #15 packfiles — TANGENT — delta-base heuristics, chain depth, multi-pack-index and commit-graph (~120).
- #17 SHA-256 callout — TANGENT — version-by-version transition history up to Git 2.56 (~120).

### phase10/refactoring-techniques.json — HEAVY  (total ~4,350, removable ~1,130)
- #0 intro — PADDING/DUP-IN — the Fowler history repeats #18, and the "green→refactor→green" paragraph is padded (~170).
- #2 house analogy — PADDING — the third paragraph (~80).
- #3 / #5 — DUP-IN — every smell in #3 already names and explains its fix, then #5 re-explains Extract Function, Parameter Object, Magic Number and Move Function (~200).
- #8 "Replace Conditional with Strategy" — DUP-X — strategy map/OCP is taught in phase9/strategy and solid-clean-code #4 (~150).
- #10 "Introduce Parameter Object and Encapsulate Field" — DUP-IN — Parameter Object explained for the third time (~100).
- #13 "Test Safety Net" — PADDING — the IDE and AI-assistant paragraphs (~100).
- #15 strangler fig / Parallel Change / Branch by Abstraction — DUP-X — owned by phase24/technical-debt-and-legacy-modernization #11/#13 (~60).
- #16 technical-debt paragraph — DUP-X — owned by phase24/technical-debt #3 (~80).
- #18 history callout — TANGENT (~110).
- #19 tip — DUP-IN — restates #13/#15 (~80).

### phase10/debugging-strategies.json — HEAVY (borderline)  (total ~4,900, removable ~1,000)
- #0 intro — DUP-IN — paragraphs 2–4 preview the scientific loop, reproduce-first and the toolkit before #3/#5 (~180).
- #2 doctor analogy — PADDING — the second paragraph maps every technique (~150).
- #6 bisect — TANGENT — the list of `terms`, `--first-parent` and `log`/`replay` options (~60).
- #8 rubber duck — PADDING — 379 words for a simple idea; keep the checklist (~150).
- #9 breakpoints — PADDING — the F-key bindings and stepping glossary (~60).
- #11 structured logging — DUP-X — log levels, correlation IDs/OpenTelemetry and vendor list overlap phase22/nodejs-production-debugging and the observability chapters (~120).
- #13 defensive programming — TANGENT/PADDING — Eiffel/Clojure contracts and `console.assert` details (~100).
- #18 regression tests — DUP-IN — "test-driven debugging" repeats the TDD loop (~50).
- #19 history callout — TANGENT — Grace Hopper's moth, Edison, Bacon (~90).
- #20 tip — DUP-IN — repeats #5/#6/#16 (~80).

### phase10/software-architecture-styles.json — HEAVY  (total ~4,900, removable ~1,170)
- #0 intro — PADDING — the five-style survey paragraph previews every section (~100).
- #2 city analogy — PADDING — 324 words, four sub-metaphors (~180).
- #5 hexagonal — PADDING — the "hexagon shape" paragraph (~60).
- #10 / #11 DDD — DUP-X — phase24/domain-driven-design is the practitioner owner (subdomains #4, entities/VOs #8, aggregates #9/#12, events/repos #13). Keep the bounded-context definition and the strategic-pattern list (phase24 points back to it); drop the four-context Product walkthrough, the subdomain paragraph and most of #11 (~400).
- #14 EDA — DUP-X — at-least-once/idempotency, the dual-write/outbox problem and Kafka ordering are owned by phase8/message-queues-and-streaming (#12) and microservice-patterns (~200).
- #17 monolith vs microservices — DUP-X — the pros/cons lists overlap phase8/microservice-patterns and scalability (~150).
- #20 history callout — TANGENT (~130).

### phase10/agile-and-process.json — HEAVY  (total ~4,850, removable ~1,640)
- #0 intro — PADDING/DUP-IN — the Snowbird history (repeated in #17) and the "This chapter covers" paragraph (~140).
- #2 ship analogy — PADDING — maps Scrum, Kanban, CI and code review onto ship roles (~180).
- #5 Scrum — TANGENT — 772 words of 2020 Scrum Guide detail (time-box maxima, "true leaders" wording change, artifact commitments, who can cancel a Sprint); far beyond what a BE interviewee needs; keep ~300 (~350).
- #7 Kanban — PADDING (~80).
- #9 "Continuous Integration" — DUP-X — the integration-hell story, Booch/Beck history, CI vs Continuous Delivery vs Deployment and the pipeline gates are all owned by phase10/testing-cicd #17/#19; keep a 3-line recap plus trunk-based development (~350).
- #14 "Reinforce Each Other" — DUP-X/PADDING — the DORA paragraph repeats testing-cicd #17 (~150).
- #15 misconceptions — DUP-IN — the three-questions, release-only-at-Sprint-end and SM-isn't-manager points repeat #5, and CI ≠ CD repeats #9 (~170).
- #17 history callout — TANGENT — CruiseControl/Hudson/Travis timeline, Takeuchi & Nonaka (~140).
- #11 code review — PADDING — small trims only (~80); this section is valuable.

## phase24 — Senior Engineering & Leadership

### phase24/domain-driven-design.json — OK  (total ~4,400, removable ~170)
- #20 interviews / #21 mistakes / #22 takeaways — DUP-IN — minor overlap with #12/#15/#18 (~170). Otherwise tight, Rails/Node-specific, and it already defers vocabulary to the architecture-styles chapter instead of re-teaching it.

### phase24/design-docs-and-technical-decisions.json — OK  (total ~3,750, removable ~110)
- #18 interviews / #20 takeaways — DUP-IN — light restatement (~110). Tight.

### phase24/technical-debt-and-legacy-modernization.json — OK  (total ~4,300, removable ~110)
- #20 / #22 — DUP-IN — the takeaways run to 312 words (~110). Tight, with good pointers to the refactoring chapter.

### phase24/incident-management-and-postmortems.json — OK  (total ~4,150, removable ~110)
- #19 / #21 — DUP-IN — light (~110). The worked example and the mitigation table carry the chapter, and it defers basics to the SRE chapter.

### phase24/conflict-resolution-at-work.json — OK  (total ~5,450, removable ~230)
- #3 — TANGENT — the Thomas-Kilmann model paragraph (~90).
- #13 — DUP-X — re-explains Bezos one-way/two-way doors (owner: design-docs #8); a one-line pointer would do (~60).
- #20 "Common Mistakes" — DUP-IN — restates scenario lessons (~80). The length comes from concrete scenarios, which is fine.

### phase24/tech-lead-skills.json — OK  (total ~4,550, removable ~180)
- #19 — DUP-X — the pre-wiring paragraph repeats design-docs #13 (~40).
- #11 — DUP-X (light) — review culture overlaps phase10/agile #11; the lead angle justifies most of it (~80).
- #24 takeaways — PADDING (~60).

### phase24/soft-skills-interview-question-bank.json — OK  (total ~4,150, removable ~80)
- #22 takeaways — PADDING — light (~80). Tight; it defers properly to the STAR, conflict and incident chapters.

## Batch summary
1. Worst three: phase9/design-patterns-in-the-wild (~35%, re-teaches other pattern chapters plus React/Redux), phase10/agile-and-process (~34%, Scrum Guide trivia plus a CI re-teach of testing-cicd) and phase9/anti-patterns-and-tradeoffs (~30%).
2. Phase9 template boilerplate repeats in all 17 chapters: an intro "This chapter covers…" paragraph, a GoF "Historical context" callout (~70–160 words) and a "When to use" tip that restates a section. Together that is roughly 3,000+ removable words.
3. Phase9 "real frameworks" sections lean on frontend and Java (React, Redux, Vue, Angular, MobX, Hibernate, Swing, Spring). The reader is a Node + Rails backend engineer, and Rails examples (AR association proxies, ActiveSupport::Notifications, AASM) are absent.
4. The pairwise "X vs Y" comparisons (Strategy/State/Template/Command; Adapter/Decorator/Proxy/Facade) are re-taught in full in each chapter. Pick one owner per pair and leave pointers elsewhere.
5. Phase10 analogies run to 300+ words, mapping every concept, and phase10 chapters re-teach each other (CI in agile vs testing-cicd; DDD/EDA in architecture-styles vs phase24/phase8). Phase24 is tight and is the model: short analogy, cross-chapter pointers, backend-specific depth.
