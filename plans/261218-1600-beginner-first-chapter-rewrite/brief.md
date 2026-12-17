# Brief: rewrite chapters beginner-first (pattern = pilot chapter 1.3)

Work context: /Users/duytang/Workspace/duy/cs-learning-hub
Plan dir: plans/261218-1600-beginner-first-chapter-rewrite/ (tools/, audit-reports/, reports/)

## Why

The owner self-studies on a phone, in Vietnamese. A full audit found chapters hard for a beginner:
jargon/acronyms before they are defined, production detail mixed into basics, no small example
followed end to end, examples/notation switching silently, and quizzes/diagrams contradicting the text.
Chapter 1.3 (CPU) was rewritten as the approved pattern. Rewrite every other chapter the same way.

**Gold example — read both files fully before starting:**
- src/content/phase1/week1-how-computers-work-cpu-fetch-decode-execute.json (EN)
- src/content/vi/phase1/week1-how-computers-work-cpu-fetch-decode-execute.json (VI overlay)
- tools/pilot-cpu-build-script.mjs (how it was assembled; a node "build script" per chapter is a good way to write both files)

## Reader

A self-taught beginner who has read the earlier chapters in curriculum order (tools/chapter-order.tsv) and nothing else.
Goal is to pass software-engineering interviews anywhere, so **never cut a concept, definition, trade-off or
worked example**. Cut repetition and packaging, and move advanced detail to the end. Do not delete knowledge.

## Chapter shape (adapt to the topic; not every chapter needs every part)

1. **intro**: concrete hook (a situation/code the reader knows) → what this chapter teaches → if it relies on an
   earlier chapter, say so with a link (`[Tên bài](/phase/<phaseId>/<slug>)`). Short.
2. **analogy** (optional): must map correctly and not contradict the text (pilot fixed "PC = current step").
3. **Small worked example FIRST**: introduce at most ~4–5 new terms, then follow ONE small concrete example from
   start to finish (a table that changes step by step and/or a `walkthrough` section) before generalising.
   The example must be small enough to trace by hand.
4. **Name and generalise**: now give the formal names/definitions, using the example as the reference.
5. **code_example**: runs the SAME example where possible. Run it (`node file.js`; ruby if installed) and put the
   real output in the explanation or as comments. Never invent output.
6. **Closer-look sections**: mechanisms, variants, numbers. Each new term defined at first use.
7. **Practical callout** ("What this means for your code / interviews").
8. **"Going further: …" / "Đọc thêm: …" sections at the end**: production details, version trivia, deep
   internals, exotic variants. Title prefix exactly `Going further: ` (EN) and `Đọc thêm: ` (VI).
9. Misconceptions (optional) and **key_takeaways** (last section).

## Rules

- **Define every acronym and term at first use**: full name + plain meaning in a few words. If it is taught
  properly in a LATER chapter, give the one-line meaning plus "(covered in [X](/phase/...))". If taught earlier,
  link back instead of re-teaching. No term may appear in a quiz unless the chapter (or an earlier one) defines it.
- **Announce every switch**: if the example, data, notation, language, index base or model changes, say so in one
  sentence. Keep one syntax per chapter; if real systems differ, show a small comparison table (pilot did this
  for assembly syntaxes). Label simplified teaching models as simplified, and say what real systems do differently.
- **Consistency**: prose, code, diagrams, walkthrough, quiz and takeaways must agree (numbers, names, direction
  of arrows, which answer is right). Same concept → same definition as its owner chapter (grep other chapters).
- **Fix every finding for your chapters** in audit-reports/batch-*.md (search by chapter slug / NNN from
  chapter-order.tsv; 00-summary.md lists the 20 high-severity ones). Verify technical claims; if you cannot
  verify a dated/version claim, soften it ("as of 2026, check the docs") rather than inventing.
- **Sentences**: short, active, one idea each. Prefer a table or list to a dense paragraph. Paragraphs ≤ ~80 words.
- **Length**: do not grow the chapter. Update `readTime` ≈ EN words / 230 per minute (format `~N min`).
- **Quiz**: keep 8–10 questions; keep `id`s stable when the question survives; every question answerable from the
  chapter; fix wrong/contradicting answers; vary the correct index (validator rejects all-same).
- **Mermaid** (English only, shared by both languages): `\n` line breaks only inside flowchart labels; no `;` in
  sequence messages; sequence aliases WITHOUT quotes (`participant PC as Program Counter`); quote flowchart labels
  that contain parentheses; write real symbols, not spelled-out ones ("ltlt", "O of n" are banned).
- **Walkthrough** nodes fit the 400×240 grid (x 40–360, y 30–215), no overlaps, edges must not pass through
  other shown nodes, tags ≤ 18 chars. Copy the pilot's structure.

## Vietnamese overlay (src/content/vi/<same path>)

- Same section count/types, same walkthrough step counts, same quiz ids and option counts as EN, else the page
  silently falls back to English. Overlay holds text only (title, content, caption, label, explanation, items,
  step title/content, quiz question/options/explanation). Code, mermaid, node labels come from EN.
- Natural Vietnamese, not word-by-word; keep English technical terms where they help lookup
  (e.g. "register", "cache", "deadlock"), but explain them; ONE Vietnamese name per concept across the chapter.
- Numbers in Vietnamese prose: dấu chấm ngăn nghìn, dấu phẩy thập phân (3.500.000; 0,286). Inside `code`, tables
  of code and mermaid keep the source format. Avoid traps found in the audit: "song song" only for parallel
  (use "đồng thời" for concurrent); "sự kiện" only for event (fact → "dữ kiện"); "ước/chia hết cho" stated
  unambiguously; "ghi nợ/ghi có" explained as left/right columns.
- Inline `code` spans and fenced blocks must be identical to EN.
- After writing EN + VI: `node plans/261218-1600-beginner-first-chapter-rewrite/tools/refresh-overlay-hash.mjs <phaseN/file.json>`.

## Per chapter workflow

1. Read EN + VI fully (or `node plans/.../tools/dump-topic.mjs . <phaseN/file.json>`), the audit findings for it,
   and skim the chapters right before/after (titles + intro) for prerequisites and owner chapters.
2. Outline: worked example, term budget before it, what moves to "Going further".
3. Write EN, then VI. Run code. Refresh hash.
4. Validate (must be 0 errors):
   `node scripts/validate-content.mjs <slug>` · `node scripts/validate-mermaid-diagrams.mjs` ·
   `node scripts/validate-translations.mjs vi <slug>`
   (warnings about the chapter you edited must be fixed too; ignore pre-existing warnings in other chapters).

## Hard limits

- Edit ONLY the EN + VI files of your assigned chapters. Do not touch curriculum.json, other chapters, src/ code,
  scripts/, or anything else. No git commands that change state (no add/commit/stash/checkout/reset).
- Other sessions have uncommitted work in this repo; leave it alone.

## Report (write to plans/261218-1600-beginner-first-chapter-rewrite/reports/<group-id>.md, in Vietnamese)

Per chapter: worked example used; what moved to "Đọc thêm"; audit findings fixed / not fixed (why);
claims not verified; words before → after; validator result. Final message: path + 3-line summary.
