# Interview-Prep Module: Open-Source Reuse Research

Date: 2026-12-17. Licenses verified via GitHub API / LICENSE files (not guessed). Stars/push = GitHub API snapshot.

**Caveat (critical):** `vercel.json` shows the PWA is deployed publicly. "Private personal app" is therefore really "public, non-commercial, free". NC/ND/GPL terms apply to public hosting too. Plan around that.

## License key
- OK to import + attribute: MIT, Apache-2.0, CC BY 4.0, MPL-2.0 (file-level copyleft, used unmodified)
- OK only if non-commercial + attribution: CC BY-NC 4.0
- Avoid bundling: CC BY-NC-ND (no adaptation; JSON conversion = adaptation), GPL (copyleft; public hosting = distribution), CC BY-SA (share-alike)
- No license: all rights reserved, link out only

---

## 1. LeetCode / DSA lists + in-browser runners

| Rank | Repo | License | Stars / push | Format | Use |
|---|---|---|---|---|---|
| 1 | https://github.com/neetcode-gh/leetcode (`.problemSiteData.json`) | MIT | 6,530 / 2026-12-17 | JSON, 450 entries: `neetcode150`/`blind75` flags, pattern, difficulty, link, per-language code paths | **Import** (best NeetCode 150 + Blind 75 metadata) |
| 2 | https://github.com/seanprashad/leetcode-patterns (`src/data/questions.json`) | CC BY-NC 4.0 | 14,465 / 2026-12-16 | JSON, 179 problems: pattern tags, difficulty, company frequency, premium flag (13) | **Import** with attribution (non-commercial OK). Only source with company-frequency data |
| 3 | https://github.com/yuchia0221/Grind-75 | MIT | 153 / 2025-02 | Python solutions only | Skip (solutions not needed) |

- **Blind 75 / Grind 75**: no canonical licensed JSON. Grind 75 list is in `yangshun/tech-interview-handbook` (`apps/website`, MIT). Blind 75 repos found are GPL-3 (mdabarik, ShaileshKumar007) or unlicensed (jaimin-bariya, 167 stars). Problem titles/URLs are facts; reuse via NeetCode JSON flag instead.
- `wislertt/leetcode-py` (Apache-2.0, 151 stars): Python practice env, not a data source. Skip.

**In-browser code runners**

| Option | License | Size / status | Verdict |
|---|---|---|---|
| Web Worker + `worker.terminate()` timeout (no lib) | n/a | 0 deps | **Best for JS tests.** Realistic, simple. Infinite loop = kill worker. Use `new Function` inside worker only |
| quickjs-emscripten (justjake), wasm QuickJS | MIT | v0.32.0, 2.4 MB unpacked, `quickjs-ng/quickjs` MIT 4,324 stars | Optional upgrade: hard memory/interrupt limits. Overkill for v1 (YAGNI) |
| Pyodide (CPython wasm) | MPL-2.0 | 14,984 stars, npm 13.9 MB unpacked, load takes seconds | Feasible for Python tests, lazy-load only on Python practice. Defer to phase 2 |
| Judge0 | GPL-3.0 | 4,540 stars, server | **Not viable** (needs backend) |

Verdict: running JS tests fully in-browser is realistic today with a Worker + timeout. Python is possible via Pyodide but heavy; phase 2.

## 2. System design

| Rank | Repo | License | Stars / push | Format | Use |
|---|---|---|---|---|---|
| 1 | https://github.com/donnemartin/system-design-primer | CC BY 4.0 (LICENSE.txt) | 380,680 / 2026-09-15 | Markdown + `resources/flash_cards` (Anki) + study guide | **Import** (attribute). Anki cards convert to our FSRS deck |
| 2 | https://github.com/karanpratapsingh/system-design | CC BY-NC-ND 4.0 | 47,461 / 2026-12-13 | Markdown + excalidraw diagrams | **Link out** (ND forbids adaptation) |
| 3 | https://github.com/ByteByteGoHq/system-design-101 | CC BY-NC-ND 4.0 | 91,807 / 2025-04-04 (stale) | `data/categories/*.md`, `data/guides/*.md` | **Link out** (ND). Stale |
| 4 | https://github.com/ashishps1/awesome-system-design-resources | GPL-3.0 | 43,965 / 2026-12-05 | Link list | **Link out** (copyleft; mostly links anyway) |

## 3. Technical / backend / front-end Q&A

| Rank | Repo | License | Stars / push | Format | Use |
|---|---|---|---|---|---|
| 1 | https://github.com/yangshun/tech-interview-handbook | MIT | 144,009 / 2026-12-17 | Markdown + Grind 75 data in `apps/website` | **Import** |
| 2 | https://github.com/yangshun/front-end-interview-handbook | MIT | 43,993 / 2026-12-17 | Markdown: `questions/{css,html,javascript}-questions.md` | **Import** (FE track) |
| 3 | https://github.com/arialdomartini/Back-End-Developer-Interview-Questions | GPL-2.0 | 16,989 / 2024-11-15 (stale) | Markdown Q list | **Link out / inspiration only** (copyleft) |
| 4 | https://github.com/jwasham/coding-interview-university | CC BY-SA 4.0 | 365,831 / 2026-11-07 | Study plan prose | **Link out** (share-alike) |

**Vietnamese-language repos (weak)**

| Repo | License | Stars / push | Use |
|---|---|---|---|
| https://github.com/duyet/vietnamese-frontend-interview-questions | MIT | 60 / 2024-10 | **Import** (only usable VN Q bank, FE only) |
| https://github.com/tuantvk/javascript-interview-questions-developer | MIT | 97 / 2021-08 (stale) | Import optional (JS, VN) |
| https://github.com/ren0503/fullstack-interviews | **none** | 944 / 2023-05 | Link out only (most popular VN repo, unlicensed) |
| quangpl/essential-interview-javascript-question-vietnamese, Long-TR/javascript-interview-questions, hoanggaphan/React-Interview-Questions, hoaphamduc/jd-assistant | **none** | 3-87 stars | Do not copy |

Verdict: no licensed VN backend Q bank found. Backend content must be imported from EN MIT sources or self-authored in VN.

## 4. Behavioral / STAR / Amazon LP / SJT

| Rank | Repo | License | Stars / push | Format | Use |
|---|---|---|---|---|---|
| 1 | https://github.com/minianon/Most-common-HR-interview-questions | MIT | 13 / 2026-12-01 | Markdown: 30 HR/behavioral Qs + answer frameworks (EN) | **Import** |
| 2 | https://github.com/kindel/biq | MIT | 1 / 2026-12-03 | Behavioral Q bank + hire/no-hire example sheets | **Import** |
| 3 | https://github.com/design-gurus/amazon-leadership-principles | CC BY 4.0 | 1 / 2026-12-09 | Prose guide: 16 LPs, Qs, STAR samples | Import with attribution (vendor marketing tone; verify content before reuse) |
| 4 | https://github.com/babangsund/amazon-flashcards | MIT | 2 / 2023-01 | 14 LP flashcards | Import (small) |

- SJT: `martinmphil/situational_judgement_tests` (MIT, demo, 2026) and `martinmphil/judgement_tests` (MIT, 2024): demos, content unverified, 0 stars. Not usable as a dataset.
- No licensed Vietnamese behavioral or EQ dataset found. Dev Kitty (`JesacaLin/dev-kitty`) has no license.

## 5. IQ / aptitude / logic / numerical

| Rank | Repo | License | Stars / push | Format | Use |
|---|---|---|---|---|---|
| 1 | https://github.com/fchollet/ARC-AGI | Apache-2.0 | 4,854 / 2025-04-04 | JSON grid pattern puzzles | **Import** (pattern/logic; abstract, not VN-style) |
| 2 | https://github.com/google-deepmind/AQuA | Apache-2.0 (LICENSE file; GitHub shows "Other") | 343 / 2017-11 | JSON/JSONL algebra word problems with rationales (train/dev/test) | **Import** (numerical reasoning; English, algebra-heavy) |

- IQ repos on GitHub (`arridepp/iq-test`, `gagan257/IQ-Test-Website`, `WSUCEG-7140/Team-Beta`) are toy web apps with no reusable dataset. `Qbject/iq-tester` is "Other" and Ravens-derived. Skip.
- `DayOneCodes/aptitude-api` has no license.
- **No open dataset** exists for FPT / Viettel / VNG / Samsung GSAT / Bosch / KMS / NashTech style tests. These must be self-authored.

## 6. Screening / recruiter / salary / remote

- Only HR-type items came from #4 (minianon, kindel above).
- `Zedtreeo/remote-job-question-generator` (0 stars): AI generator, no license verified. Skip.
- `mashayeakh/Interview-Questions-Answers` (remote Q&A, 0 stars): no license verified. Skip.
- **No licensed dataset** found for salary negotiation, take-home, async comms, timezone questions. Self-author.

## 7. Full OSS interview-prep app to fork

- No suitable licensed, maintained app found. Search hits were toy projects (Dev Kitty: no license, 2023; `mern-stack-interview-questions-answers`: MIT, 1 star, MERN-only).
- Verdict: **do not fork.** Adding a module inside the existing React+Vite app is simpler (YAGNI). Reuse data only, not app code.

## 8. Spaced repetition

| Repo | License | Stars / push | Verdict |
|---|---|---|---|
| https://github.com/open-spaced-repetition/ts-fsrs (`ts-fsrs` v6.0.1 on npm) | MIT | 922 / 2026-12-17 | **Use.** Maintained TS FSRS impl. |
| https://github.com/open-spaced-repetition/fsrs.js | MIT | 180 / 2024-04 (stale) | Superseded by ts-fsrs. Skip |

---

## Recommended reuse strategy

**Import as data (bundle JSON/MD, in-app "Sources & license" page, attribute each):**
- DSA: `neetcode-gh/leetcode .problemSiteData.json` (MIT) as the spine: NeetCode 150 and Blind 75 flags, patterns, difficulty, links. Optional: `leetcode-patterns questions.json` (CC BY-NC, non-commercial only) for company-frequency tags.
- Q&A: `tech-interview-handbook` + `front-end-interview-handbook` Markdown (MIT); `duyet/vietnamese-frontend-interview-questions` (MIT) for VN FE.
- Behavioral: `minianon` + `kindel/biq` (MIT). Optional `design-gurus` LP guide (CC BY 4.0).
- Flashcards: `donnemartin` Anki cards (CC BY 4.0) converted to our FSRS deck.
- Numerical/logic practice (optional): AQuA + ARC-AGI (Apache-2.0).
- SRS engine: `ts-fsrs` (MIT).
- Code runner: plain Web Worker with timeout for JS. Pyodide deferred to phase 2, lazy-loaded.

**Link out only (do not bundle):**
- System design: ByteByteGo and karanpratapsingh (CC BY-NC-ND). ashishps1 (GPL-3, mostly links).
- Q&A: arialdomartini (GPL-2), jwasham (CC BY-SA), ren0503 and all unlicensed VN repos.
- Judge0 (server-only, GPL-3).

**Must self-author (no usable open license or no dataset):**
- Vietnamese IQ / logic / numerical tests in the style of FPT, Viettel, Samsung GSAT, VNG, Bosch, KMS, NashTech. Write an original question bank with computed answers. Do not scrape.
- Vietnamese-language behavioral answers (STAR, in VN), VN-specific EQ/SJT scenarios.
- Hanoi/VN market content: salary in VND/USD, VN interview process, Vietnamese-to-remote transition.
- Remote-job content: async comms, timezone, take-home, salary negotiation for international roles.
- Backend Q&A in VN: nothing licensed exists; write it or use EN MIT sources as a basis and translate.

**Phasing (YAGNI):**
1. Phase 1: DSA (NeetCode JSON + JS Worker runner) + FSRS flashcards from donnemartin + behavioral MD. Low risk, all MIT/CC BY.
2. Phase 2: system-design section (self-written summaries + links to ByteByteGo/karanpratapsingh), VN Q&A, Python runner via Pyodide.
3. Phase 3: self-authored VN IQ/logic bank, VN behavioral, remote/screening.

## Unresolved questions
1. Is the PWA truly private or publicly deployed on Vercel? If public, drop CC BY-NC (leetcode-patterns) or keep it strictly non-commercial, and never bundle GPL content.
2. Blind 75 list: no license on any canonical source. Treat as facts (titles/links) or use only NeetCode's MIT-licensed flag set?
3. Donnemartin Anki decks: verified under the repo's CC BY 4.0 text, but the per-file license of `flash_cards` was not individually checked.
4. design-gurus LP guide: content quality not reviewed; CC BY 4.0 confirmed only.
5. Remote-job and salary-negotiation sources: none verified. Need a manual scan or self-authoring decision.
6. AQuA: LICENSE file says Apache-2.0 while GitHub detects "Other". Confirm before bundling.
