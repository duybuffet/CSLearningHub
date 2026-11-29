# Pass 1: trim the shared scaffolding (EDIT brief)

**The reader's goal (overrides the audit's "backend Node/Rails" framing):** understand *every*
software-engineering concept well enough to pass interviews anywhere — any company, any stack. So:
never remove a concept, a definition, a trade-off, a number, or a worked example. Interview callouts
that give a crisp, quotable answer are valuable — keep the answer even if it summarises the body;
only drop the parts that are pure restatement. Pass 1 removes *packaging*, not knowledge.

The audit (`reports/batch-*.md`, `verbosity-audit-rubric.md`) found ~19% of all prose is removable.
The user approved **pass 1 only**: remove the scaffolding every chapter repeats. Expected saving
~300–500 words per chapter. Knowledge must not be lost — when in doubt, keep.

Read your batch's audit report first: it already names the sections. Only act on findings that fall
under the four cuts below; leave DUP-X re-teaching and TANGENT depth for later passes.

## The four cuts (and nothing else)

1. **History callouts** — callouts (usually `variant: "info"`) that are mainly history/trivia
   ("Brief history", inventors, years, origin stories). Delete the section. If a quiz question or a
   later section depends on a fact in it, keep one sentence of that fact in the most related section
   instead (or keep the callout cut to 1–2 sentences).
2. **Intro roadmaps** — the end of the intro that lists what the chapter will cover ("This chapter
   covers…", "In this chapter we will…", a bullet list mirroring the section titles), and intro
   paragraphs that pre-teach a later section in detail. Remove them; keep the hook and the "why this
   matters" part of the intro.
3. **Over-long analogies** — keep the analogy, but cut it to the core mapping, **≤ ~120 words**. Drop the
   parts that walk the analogy through every later section.
4. **Restating closers** — the end-of-chapter cluster (Common Misconceptions / Mistakes section,
   interview callout, tip/warning callouts, key_takeaways) often says the same thing 3 times.
   - `key_takeaways`: keep, but each item one or two sentences, max ~8 items; no re-explaining.
   - interview / tip / warning callouts: delete if they only restate the body or the takeaways; if they
     hold one genuinely new point (a crisp interview answer, a gotcha not stated elsewhere), keep just
     that point (cut to a few sentences).
   - Misconceptions/Mistakes sections: keep items that add new information; cut items that restate a
     section verbatim-in-spirit.

## Do NOT touch

code blocks, diagrams (mermaid), walkthrough sections, quiz answers/options (except the minimal fix
below), the core explanation sections, chapter titles/taglines, curriculum.json. In
`phase16/threat-modeling-and-supply-chain-security.json` leave the incident table/list alone.

## Keep English and Vietnamese in lockstep (critical)

Every chapter has an overlay `src/content/vi/<same path>`; sections are matched **by index**.
- Deleting EN section #i → delete vi section #i in the same edit.
- Shortening an EN section → shorten the vi section the same way (Vietnamese, same tone as the
  existing overlay; technical terms stay English; inline `code` spans must stay identical — the
  validator checks).
- Quiz: if a question's answer only existed in removed text, rewrite that question minimally (EN and
  vi `question`/`options`/`explanation`, keep `correct` valid) or keep the needed sentence in the body.
- After editing a chapter, set the overlay hash (all overlays are current right now):
  `node -e "import('./scripts/translation-overlay-helpers.mjs').then(({sourceHash})=>{const fs=require('fs');const f=process.argv[1];const en=JSON.parse(fs.readFileSync('src/content/'+f));const p='src/content/vi/'+f;const vi=JSON.parse(fs.readFileSync(p));vi.sourceHash=sourceHash(en);fs.writeFileSync(p,JSON.stringify(vi,null,2)+'\n')})" phaseN/file.json`
- Update the EN `readTime` to `~N min` with N = round(prose words / 200) (prose = section content,
  explanation, items; exclude code).

Write JSON with 2-space indent and a trailing newline (as the files are now). Edit only your batch's
chapter files (EN + vi). Do not commit.

## Check

- `node scripts/validate-content.mjs <file-substring…>` → 0 errors, 0 warnings for your files
- `node scripts/validate-translations.mjs vi <file-substring…>` → 0 errors, 0 warnings for your files
- Re-read each edited chapter's intro→closers once: it must still flow and nothing a quiz asks about
  is gone.

## Report

Append to `reports/pass-1-<batch>.md`: per chapter, words before → after and one line on what was cut.
Final reply: total before → after for your batch, and any chapter where you deliberately kept something
the brief would normally cut (and why). Under 200 words.
