# Pass 1 — batch-e (phase9, phase10, phase24)

Prose words (content/explanation/items, code excluded), before → after. EN + vi overlay edited in lockstep; sourceHash and readTime updated. Validators: 0 errors / 0 warnings for phase9/, phase10/, phase24/.

- **phase9/singleton.json**: 3463 → 3117 — intro roadmap para; analogy cut to core mapping; GoF history callout; framework list in tip; framework takeaway
- **phase9/factory-method.json**: 3461 → 3294 — intro roadmap para; analogy cut to core mapping; framework-list lines in tip (repeat #14)
- **phase9/abstract-factory.json**: 3483 → 3192 — intro 'what you will understand' para; analogy cut; misconceptions 1+2 merged (same point); GoF history callout
- **phase9/builder.json**: 3672 → 3238 — intro participants + library-list paras (pre-teach #4/#16); analogy cut; GoF/RTF/fluent-interface history callout; 'when to use' list in tip (restates #12)
- **phase9/adapter.json**: 3190 → 2820 — intro roadmap para; power-adapter analogy cut; GoF history callout; 'in the wild' list in tip (repeats #14)
- **phase9/decorator.json**: 2992 → 2789 — intro framework list (repeats #12) cut to one line; coffee analogy cut; 'when to use' list in tip
- **phase9/facade.json**: 2841 → 2560 — intro roadmap para; concierge analogy cut; GoF/etymology history callout; 'red flags' list in tip (repeats #12)
- **phase9/proxy.json**: 4071 → 3526 — intro framework preview + four-variant list + roadmap; three analogies cut to one core mapping; history callout cut to the one Vue 2/Vue 3 fact; 'when to use' list and gotchas already in #14/#17 dropped from tip
- **phase9/composite.json**: 2666 → 2431 — intro 'where you already see this' list (repeats #12); org-chart analogy cut; origin callout cut to the two non-history facts; 'when to use' list in tip
- **phase9/observer.json**: 3184 → 2842 — intro roadmap + framework list (cut to one line); newsletter analogy cut; 'when to use' and framework list in tip; framework-list takeaway (4th repeat)
- **phase9/strategy.json**: 2703 → 2320 — intro roadmap para; GPS analogy cut (kept sort/TimSort fact); GoF history callout; 'when to use' + framework list in tip
- **phase9/command.json**: 3234 → 2970 — intro roadmap sentence; restaurant analogy cut (BullMQ preview of #10 dropped); checklist items that restate #16 dropped; framework-list takeaway
- **phase9/state.json**: 2997 → 2798 — intro roadmap para; vending-machine analogy cut; 'when to use' list in tip
- **phase9/iterator.json**: 3402 → 3102 — intro roadmap para; TV-remote analogy cut; async/await-via-generators callout cut to the mechanism; 'when to use' and repeated Iterator Helpers para in tip
- **phase9/template-method.json**: 3086 → 2843 — intro framework list (repeats #12); bakery analogy cut; GoF/Hollywood history callout (the 'Hollywood principle' name moved into the intro); framework list in tip
- **phase9/design-patterns-in-the-wild.json**: 4075 → 3789 — intro roadmap sentences; airport/newspaper analogy cut to core mappings; GoF history callout (its one point already in the intro)
- **phase9/anti-patterns-and-tradeoffs.json**: 4010 → 3482 — intro preview + outcomes paras; four-part architect analogy cut to one; history callout cut to the descriptive-vs-prescriptive point; when/when-not (restate #16) and AngularJS/jQuery history para dropped from tip
- **phase10/solid-clean-code.json**: 6822 → 6206 — intro filler para; nine-part Swiss-knife analogy cut to the knife image; provenance history callout; traps callout cut to its two new points; one takeaway (naming) and the takeaway interview clause dropped
- **phase10/testing-cicd.json**: 5156 → 4444 — intro paras that pre-define every layer + roadmap (replaced by one 'why' line); factory-line analogy cut to core mapping; history callout; two tip items repeating #6
- **phase10/git-internals.json**: 4246 → 3798 — intro paras pre-teaching DAG/refs/index (#5/#7/#9) cut to one sentence; library analogy cut; SHA-256 callout cut from version-by-version history to the key facts
- **phase10/refactoring-techniques.json**: 4164 → 3812 — padded intro closing sentence; house analogy cut; Smalltalk/Opdyke/Fowler history callout; three tip items that repeat the takeaways verbatim-in-spirit
- **phase10/debugging-strategies.json**: 4751 → 4204 — intro paras previewing the loop/reproduce/toolkit + roadmap (replaced by one summary para); doctor analogy cut; Hopper/Edison/Bacon history callout; two tip items already taught in #5/#16
- **phase10/software-architecture-styles.json**: 4629 → 4157 — intro five-style survey para; four-part city analogy cut to core mappings; Cockburn/Evans/Fowler history callout; one tip item restating #8
- **phase10/agile-and-process.json**: 4676 → 4174 — intro roadmap para; train-vs-ship analogy cut to core mapping; three misconceptions restating #5/#9 (release timing, SM not a manager, CI vs CD); Manifesto/Scrum/Kanban/CI-tool history callout
- **phase24/design-docs-and-technical-decisions.json**: 3589 → 3526 — intro roadmap sentences (kept the interview-relevance line)
- **phase24/tech-lead-skills.json**: 4401 → 4322 — intro roadmap para
- **phase24/incident-management-and-postmortems.json**: 4019 → 3981 — analogy: dropped the ICS-origin history paragraph

phase24 untouched (already tight): domain-driven-design, conflict-resolution-at-work, technical-debt-and-legacy-modernization, soft-skills-interview-question-bank.

**Batch total: 102983 → 93737 (−9246, 9%)**

Deliberately kept:
- Info callouts that carry knowledge rather than history were kept: factory-method #17 (GoF intent + Factory vs Abstract Factory), decorator #16 (TC39 vs legacy decorators), observer #18 (Observer vs Pub/Sub), command #15 (event sourcing), state #17 (real-world FSMs).
- Some history callouts were cut down to 1–2 sentences instead of deleted, because they held facts that are knowledge: proxy (Vue 2 defineProperty limits), composite (GoF transparent/safe advice, works with Decorator), iterator (async/await on generators), git (SHA-1DC and SHA-256), anti-patterns (patterns are descriptive, not prescriptive).
- Interview and gotcha tips were trimmed rather than deleted when they held crisp answers (testing-cicd, refactoring, debugging, solid traps, wild diagnostic questions, agile retro formula).
- Removing the template-method history callout moved the "Hollywood principle" name into the intro. Removing the GoF callouts in singleton and factory-method kept the GoF intent lines that sit in the body.
- No quiz needed rewriting; every quiz answer is still covered by body text.
