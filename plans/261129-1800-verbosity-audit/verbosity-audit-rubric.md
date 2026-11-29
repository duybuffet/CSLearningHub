# Verbosity audit: rubric

The reader is one person studying for mid–senior **backend (Node.js + Rails) interviews**, reading on a
**phone**, a chapter at a time. Chapters average ~4,200 words (~20 min). The user asked: which lessons
have **too much unnecessary text**? This is a REPORT ONLY audit — do not edit any file.

Already measured mechanically: almost no copy-paste between chapters and very little filler phrasing.
So look for waste at the level of *ideas*, not phrases.

## What counts as unnecessary (tag each finding with one code)

- **DUP-X** — re-teaches in full something another chapter owns (see `concept-overlap-map.md`). A
  2–3 sentence recap with a pointer is fine; a 300–500-word re-explanation is not. Name the owning chapter.
- **DUP-IN** — says the same thing twice inside the chapter (intro previews a section in detail, two
  sections overlap, a callout or the walkthrough repeats a section nearly verbatim). Key takeaways that
  summarise are expected — only flag them if they are long and re-explain.
- **TANGENT** — off the chapter's topic, or depth beyond what a working backend engineer / interviewee
  needs (academic history, exhaustive vendor/feature lists, niche internals, other languages' details
  that don't serve the point).
- **PADDING** — the section's point could be made in roughly half the words (long wind-ups, several
  examples where one does, restating the question before answering it).

## What is NOT a problem

- Depth on things that matter for backend work or interviews (DB internals, concurrency, distributed
  systems, Node/Rails specifics, system design trade-offs).
- Worked examples, numbers, code and diagrams that carry the explanation.
- The walkthrough figures (just added on purpose) — only flag text that now duplicates one.
- A chapter being long simply because the topic is big. Long ≠ verbose.

Be strict but fair: if a chapter is tight, say "OK" and move on. Do not invent problems.

## Output

Write `reports/<your-batch-name>.md` with, per chapter:

```
### phaseN/file.json — OK | TRIM | HEAVY  (total ~W words, est. removable ~R words)
- #idx "Section title" — CODE — one line: what to cut/condense and why (owner chapter for DUP-X)
```

OK = < ~5% removable; TRIM = 5–20%; HEAVY = > 20%. Estimate R honestly from section word counts.
End with a 5-line batch summary: the worst 3 chapters and any cross-chapter pattern you noticed.

Your final reply to the orchestrator: just the per-chapter verdict lines (file — verdict — est. removable
words) and the summary, under 300 words.
