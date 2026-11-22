# solid-extension — `phase10/solid-clean-code` (EN + VI)

Extended the existing chapter in place (23 → 32 sections, readTime ~22 → ~32 min). No existing correct content rewritten.

## Added (EN `src/content/phase10/solid-clean-code.json`)
Inserted after the DRY/KISS/YAGNI code example (before Naming):
- **Coupling and Cohesion: The Goal SOLID Serves** — definitions, narrow/explicit/stable coupling, the six classic coupling kinds (content → common → external → control → stamp → data), mapping SRP/ISP → cohesion, DIP/OCP → coupling, LSP → trustworthy contracts; review heuristics.
- **Diagram** (flowchart TD) — coupling ladder worst → best.
- **Composition Over Inheritance** — GoF 1994 maxim, fragile base class (Bloch's counting-collection case), subclass/mixin explosion (2^n), when inheritance is still right.
- **Code example (JS)** — `CountingCollection` double count (prints 6) vs decorator composition (prints 3; logging+counting stacked).
- **Law of Demeter and Tell, Don't Ask** — train wreck `order.customer.address.city`, delegate decisions; caveat: fluent APIs, plain data/config/DTOs, value objects are not violations; don't over-delegate; Rails `delegate ... allow_nil: true`.
- **Code example (JS)** — before crashes with `TypeError` on null address; after `order.shippingCost()` → 2 / 0 / 5; fluent array pipeline and config read shown as fine.
- **Applying These in Rails and Node** — fat models vs service objects, callbacks vs SRP (fire on every save; `after_create` inside the INSERT transaction; `after_commit` + enqueue job), concerns as mixins that hide size, Node DI via composition root (fenced JS block), NestJS `@Injectable()`/`providers` container as convenience over DIP.
- **Code example (`ruby`)** — `after_create :charge_card` model vs `Order` (enum + validation + `mark_paid!`) + `PlaceOrder` service with injected defaults.

Inserted before key_takeaways:
- **How This Comes Up in Interviews** — 6 questions (SOLID with real example, when to violate DRY incl. Sandi Metz "wrong abstraction", inheritance vs composition, fat Rails models/callbacks, DI in Node, "isn't this over-engineering?") with mid vs senior answers, plus an answer shape.

Key takeaways: +3 bullets (7 → 10): coupling/cohesion; composition + LoD/Tell-Don't-Ask; backend reality (Rails/Node) + interview answer shape.

Quiz (still 10, answer positions unchanged 0,3,1,2,0,3,1,2,0,3):
- q5 (was DIP, duplicated by q9) → fragile base class / composition (correct 0).
- q8 (was 2nd LSP question; LSP still covered by q3) → Rails `after_create` charging on import → service object (correct 2).
- q10 (was trivial KISS definition) → which chain is a real LoD violation (correct 3).

## Verified
- All JS snippets run with Node 23; claimed outputs match (6 / 3 / add x / addAll 2 / 3; TypeError / 2 / 0 / 5 / [ 'an', 'binh' ] / 10; composition root `ch_test_1 1`).
- Ruby snippet: `ruby -c` Syntax OK (Ruby 2.7). Rails APIs checked from knowledge: `enum :status, {...}` (Rails 7+ syntax), `after_create`/`after_commit` transaction semantics, `skip_callback(:create, :after, :charge_card)`, `delegate ... allow_nil: true`, `ActiveSupport::Concern`. Not runnable here.
- Facts: GoF "favour object composition over class inheritance" (1994); Bloch Effective Java InstrumentedHashSet example; Law of Demeter (Northeastern, 1987); coupling ordering per Myers/Stevens/Constantine structured design; Sandi Metz "duplication is far cheaper than the wrong abstraction". No version numbers stated.
- Unsure: the "12 → 4 minutes" figure is an illustrative sample answer phrasing, not a cited fact.

## VI overlay (`src/content/vi/phase10/solid-clean-code.json`)
Backed up old overlay to scratchpad, regenerated skeleton with `--force`, merged back all unchanged sections/quiz verbatim, translated only new sections, 3 new takeaway bullets and q5/q8/q10.
Glossed once: low coupling/high cohesion, fragile base class (lớp cha dễ vỡ), train wreck, "favour object composition…", Sandi Metz quote, anemic. Kept in English: coupling, cohesion, composition, inheritance, mixin, decorator, callback, concern, service object, composition root, container, Tell Don't Ask, Law of Demeter. Large numbers written Vietnamese-style (1.500, 5.000).

## Validators
- `validate-content.mjs solid-clean-code` — 0 errors, 0 warnings
- `validate-mermaid-diagrams.mjs solid-clean-code` — 7 diagrams parsed, 0 failed
- `validate-translations.mjs vi solid-clean-code` — 0 errors, 0 warnings (sourceHash fresh: 336071491afa)
