# Ruby group report (phase 23, week 65)

Files (EN + VI overlay each):
- `src/content/phase23/ruby-core-idioms.json` + `src/content/vi/phase23/ruby-core-idioms.json`
- `src/content/phase23/ruby-object-model-and-metaprogramming.json` + `src/content/vi/phase23/...`
- `src/content/phase23/ruby-concurrency-gvl-threads-fibers.json` + `src/content/vi/phase23/...`

Validators: `validate-content` 0 errors / 0 warnings, `validate-mermaid-diagrams` 15/15 parsed, `validate-translations vi` 0 errors for each file. Each VI file has one warning, "curriculum-titles out of sync", and the lead clears it by running sync-translated-titles. The VI titles are "Ruby Core Idioms", "Object model & metaprogramming trong Ruby" and "Concurrency trong Ruby: GVL, Thread & Fiber".

Each chapter has 23–26 sections, 5 diagrams, 3 code sections (at least one `code_concept`), 2 callouts, 10 key takeaways and 10 quiz questions with the answers spread across A–D. Every Ruby snippet was run on local Ruby 2.7.4, and the output in the comments matches. Code that needs 3.x/4.0 is either commented out with its version named, or reasoned through (the Ractor `#value` example; the sum 333383335000 was verified).

## 1. Ruby Core Idioms
- Covers: everything is an object (immediates, pass-by-sharing), symbols vs strings (Symbol GC 2.2, `-"str"`), freeze/dup/clone, frozen literals and chilled strings (3.4), truthiness and `&.` (does not short-circuit the chain, unlike JS `?.`; verified), blocks/yield, proc vs lambda (arity, `return`, `LocalJumpError`, `next`/`break`), Method objects, `&:sym`, `it` (3.4), Enumerable/Comparable/lazy, implicit vs explicit conversions, the keyword-argument split from 2.7 to 3.0 (`...`, anonymous `&` 3.1 and `*`/`**` 3.2), pattern matching, the `||=` memo trap, `equal?`/`==`/`eql?`/`===`/`hash`, `Data` (3.2), interview Q&A.
- Verified while running: proc arity with optional args differs from lambda, so I dropped that claim. `Symbol#to_proc.lambda?` is false on 2.7 and true on 3.0+; the code comment says so.
- Versions: Hash#inspect format changed in 3.4; in 4.0 `Set` is core and `*nil` no longer calls `to_a`. 4.0 still does not freeze literals by default.

## 2. Ruby Object Model & Metaprogramming
- Covers: class bodies as executed code / `self`, class-level ivars vs `@@` vs `class_attribute`, singleton classes and their parallel hierarchy, the lookup chain with include/prepend/extend (verified `[Auditing, Record, Persistence, Object]`), `super` = next in ancestors, hooks, a 20-line runnable re-implementation of ActiveSupport::Concern (plus its dependency deferral), send/public_send, method_missing + respond_to_missing?, define_method into a generated module (override with `super`, same layout Rails uses), class_eval/instance_eval table, monkey-patch risks (`Array#sum` 2.4, `Hash#except` 3.0), refinements, Ruby::Box (4.0 experimental), how Rails uses it (has_many reflection + GeneratedAssociationMethods, lazy attribute methods, scope/delegate/enum, Zeitwerk uses `Module#autoload`), performance/debug costs, security (constantize/send allowlists).
- Correction found while running: `respond_to?` honours refinements on 2.6+, so I removed the claim that reflection ignores them. Text now says `send` and `&:sym` honour them since 2.4, `public_send` and `respond_to?` since 2.6.
- Unsure (not run, from memory of Rails source): dynamic `find_by_*` finders define a real method after the first `method_missing` call; attribute methods are defined no later than the first instantiation; Concern `prepended do` arrived in Rails 6.1.

## 3. Ruby Concurrency: GVL, Threads & Fibers
- Covers: what the GVL protects and when it is released (per Ractor since 3.0, ~100 ms time slice), benchmarks run on CRuby (I/O 0.20 s; CPU serial ≈ threaded; racy counter 100–250 of 1000; locked 1000), Thread/Mutex (not reentrant, Monitor)/Queue/SizedQueue/ConditionVariable, `Thread.current[]` is fiber-local vs `thread_variable_get` (verified), Timeout dangers, Rails thread safety (class state, Current attributes, pool sizing), Puma workers × threads, Fiber scheduler/async/Falcon and `isolation_level = :fiber`, Ractors (4.0 API), JRuby/TruffleRuby, YJIT/ZJIT, GC (generational, incremental, compaction, VWA, modular GC), interview Q&A.
- Verified facts (sources):
  - Ruby 4.0.0 released 2025-12-25; latest stable is 4.0.10, with 3.4.13 still maintained and 3.3.14 near EOL (ruby-lang.org/en/downloads, news 2026-11-18).
  - 4.0 NEWS: `Ractor::Port` added; `Ractor.yield` and `#take` removed; `join`/`value`/`monitor` added; Ractor still experimental. ZJIT is experimental and not recommended for production, with a production goal of 4.1. Ruby::Box is experimental. Set and Pathname are core; `*nil` changed; size pools grow independently (ruby-lang.org 4.0.0 release post, NEWS-4.0.0).
  - Rails' generated Puma config uses 3 threads, changed from 5 in Rails 7.2 (Rails "Tuning Performance for Deployment" guide, Judoscale "Puma default threads changed").
  - JRuby 10 (April 2025) targets Ruby 3.4 and needs Java 21 (jruby.org). TruffleRuby 34 (2026) targets Ruby 3.4 (TruffleRuby releases).
- Unsure / hedged in the text: the YJIT speedup of "commonly reported 15–30%"; the option name `--yjit-mem-size` ("in recent versions"); Puma version numbers (deliberately not stated); the `async` gem's exact current API (the example is commented out and uses `Async do |task| task.async {}.wait`).
- Kept short to avoid overlap: Puma capacity math (Rails Performance chapter) and Sidekiq specifics (Background Jobs chapter). Both are pointed to by name.

## VI terminology
Kept in English: GVL, thread, fiber, lock, race, lost update, back-pressure, reactor, singleton class, ancestors, hook, macro, ghost method, definee, monkey patch, refinement, memoization, truthy/falsy, immediate, shallow/deep copy, chilled, value object, duck typing, pattern matching, keyword argument, worker, copy-on-write, time slice, tail latency.
Glossed once: "phạm vi từ vựng (lexical)" for refinements, "lập lịch hợp tác (cooperative)" for fibers, "đánh thức giả (spurious wake-up)".
