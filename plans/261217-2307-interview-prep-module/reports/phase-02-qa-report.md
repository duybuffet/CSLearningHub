# Phase 02 QA Report (Interview prep: behavioral, story bank, screening)
Date: 2026-12-18 · Build: `yarn build` after post-review fixes · Preview :4173 · Headless Chrome for Testing (puppeteer-core)
Scope: no source changes, no commit. Screenshots: `/private/tmp/claude-501/-Users-duytang-Workspace-duy/2647b218-2a10-4733-b67f-132b6bc6494a/scratchpad/qa/p2-shots/`

## Automated
| Check | Result |
|---|---|
| `yarn build` (tsc -b + vite build + PWA) | PASS |
| `yarn validate:content` (interview 9 files, 0 err/0 warn) | PASS |
| `yarn test:interview` (node --test) | PASS 14/14 |
| `yarn lint` | FAIL: `eslint: command not found` (eslint not in devDependencies). Pre-existing config gap, not phase-2 code |

## Browser checks
| # | Check | Result | Note |
|---|---|---|---|
| B1-B4 | New story, title/STAR autosave with focus kept (no blur), Vietnamese diacritics exact in all 6 fields, reload keeps all | PASS | |
| B5 | Competency chips toggle, lang select, word-count hint | PASS | 93 words in hint |
| B6 | Bank list shows VI title | PASS | |
| C1 | Picker on phone: dialog inside 375 viewport, link persists | PASS | box x=12 w=351 |
| C2 | "Write a new story for this" -> editor shows linked question | PASS | |
| C3 | Picker lists unlinked story first with "Suggested" badge | PASS | after script fix |
| C4 | Picker closes on Escape | PASS | |
| C5 | Picker empty-state copy when all stories already linked | FAIL | D1 |
| C6 | Unlink from question persists | PASS | |
| C7 | Delete linked story removes it + question link | PASS | |
| C8 | Editor linked list + unlink | PASS | |
| E1 | Add to review -> srs `bq:<id>` + "Remove from review" | PASS | |
| E2 | Today bq card after DSA card: linked story on Show answer | PASS | bq is card 2 of 2 |
| F1-F3 | Market All/VN/Global counts 114/48/66, id prefixes match | PASS | |
| F4 | `kind=eq` 8/8, `c=ownership` 20/20 vs content | PASS | |
| F5 | Screening tabs VN 10/10, Global 8/8 | PASS | |
| G1 | Gross/net guide 375: no page hscroll, both tables inside overflow wrapper | PASS | |
| G2 | VN salary guide shows asOf + verify box | PASS | |
| X5/X6 | VN overtime guide 375: OT table 3 rows, 150/200/300% visible, no hscroll | PASS | screenshot X5 viewed, renders correctly |
| H1 | VI self-intro Copy: clipboard == template markdown (2054/2054), label "Copied" | PASS | |
| H2 | EN 2-min template copy matches | PASS | |
| I1 | Export via download: file `cs-hub-interview-20261217.json`, schema 2, 2 stories, VI text exact, no progress key | PASS | |
| I2 | Clear storage -> empty stories copy | PASS | |
| I3 | Import v2 backup (confirm accepted) restores stories | PASS | |
| I4 | Import v1-shaped backup (no stories): dsa/srs/market restored, stories = {} | PASS | |
| I5 | Garbage backup -> "Import failed: Backup data must be an object" | PASS | |
| J1-J6 | Corrupt `stories` (string, number, null, array, bad fields, key mismatch) on stories/question/today/home | PASS | 0 page errors |
| J7 | Raw `{not json` in cs-hub-interview: falls back, no crash | PASS | |
| X1 | Unknown competency `bogus-tag` in stored story | PASS (note) | Story kept; UI shows only valid chip. Raw localStorage still holds `bogus-tag` until next autosave (D3) |
| X2 | Storage full: `storyNotSaved` alert shown | PASS (note) | Alert shown. Textarea keeps typed text but storage keeps only last saved value (D4) |
| X3 | Sources page: 4 LICENSE links, target=_blank, rel=noopener | PASS | repo homepage links also present (intended) |
| X4 | biq EN question reveal shows "What they assess" + "Shape of a strong answer" | PASS | 36/36 kindel-biq items covered by `behavioral-original-guidance-overlay.json` |
| X4b | minianon strong-answer reveal opens | PASS | |
| Route matrix | 16 routes x 375/1280 x dark: no hscroll, no offending overflow, theme OK, 0 console errors | PASS (32/32) | |
| Route matrix | same, light | PASS (layout) | Script's theme assertion expected `data-theme=light`; light has no attribute. Layout metrics and console all clean. Light screenshots saved |
| 1280 light | question page shows linked story; reveal and editor functional | PASS | |
| P1 DSA | Pattern page status select persists to `dsa` | PASS | |
| P1 Today / Settings | render, Export/Import buttons present | PASS | |
| P1 Learn | `/` and a topic page: no console errors | PASS | |
| Learn invariant | `cs-hub-progress` byte-identical after full interview session | PASS | baseline == seed |
| Console | 0 errors/warnings across all interview sessions | PASS | |

Totals: main run 44 checks, 39 pass; 5 fail = 3 script bugs (C3, E2, DSA selector, fixed and rerun: pass), 1 light-theme assertion bug (layout pass), 1 real defect (C5). Extra checks X1-X6: pass.

## Defects
| ID | Sev | Summary | Repro | Evidence |
|---|---|---|---|---|
| D1 | Low | Picker empty copy misleading. When all stories are already linked, it says "You have no stories yet." | 375 dark. Create 1 story, link it to a question, open the question, click "Link a story" | `p2-shots/C5-picker-all-linked-375-dark.png`. Copy should say all stories are linked. Also: `pickStoryEmpty` string in `src/lib/interview-ui-strings-behavioral.ts` |
| D2 | Low | `yarn lint` broken: eslint not installed | `yarn lint` | `eslint: command not found` |
| D3 | Info | Unknown competency is repaired in memory but raw storage keeps it until next write. Export would carry it; import repairs it | Seed story with `competencies:["ownership","bogus-tag"]`, open editor | Chip shows only Ownership. Stored value unchanged |
| D4 | Low | On storage-full, the editor shows the alert but keeps typed text in the textarea. After reload the text is gone | Fill localStorage to quota, type in a story field, reload | `X2-storage-full-375.png`. Alert text: "Not saved: browser storage is full or blocked..." Storage held 2 chars, textarea 611 |

No Critical/High defects found.

## Unresolved questions
1. D4: should the editor revert the textarea to the last saved value (as the store comment intends) or keep the draft with a stronger warning?
2. D3: repair on read only. Acceptable, or should the store rewrite on rehydrate?
3. Light-mode route screenshots were checked by metrics and console only, not visually.
4. Visual review of picker, OT table and biq reveal is by screenshot spot-check only.

Scripts: `/private/tmp/claude-501/-Users-duytang-Workspace-duy/2647b218-2a10-4733-b67f-132b6bc6494a/scratchpad/qa/p2-flows.mjs`, `p2-extra.mjs`, `p2-extra2.mjs`, `p2-extra3.mjs`, `p2-p1dsa.mjs`. Results: `p2-results.json`, `p2-matrix.json`.
