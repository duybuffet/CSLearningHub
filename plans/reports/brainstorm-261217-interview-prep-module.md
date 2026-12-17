# Brainstorm: Interview Prep module (separate from Learn)

Date: 2026-12-17 · Status: agreed in brainstorm, pending plan
Research: [researcher-interview-prep-open-source-report.md](researcher-interview-prep-open-source-report.md)

## Problem / requirements
- New **Interview** area beside **Learn**; must NOT touch learning progress (`cs-hub-progress`).
- Covers every SWE interview type for VN (Hà Nội) companies + remote/global jobs: DSA/LeetCode, system design, technical Q&A, behavioral (+EQ/situational), HR/recruiter screening, salary, IQ/aptitude.
- Reuse open source where licensed; self-author the rest.
- Decisions from user:
  - Existing phase21 (Interview Prep) + phase22-24 stay in Learn; Interview area deep-links to them, no duplication.
  - LeetCode = tracker + pattern notes + spaced-repetition review, solve on leetcode.com (no in-app runner).
  - AI mock interview + grading: YES, via serverless + LLM. Provider switchable (Gemini paid now, Claude later).
  - VN content separate from global content (not a translation overlay).
  - EQ merged into Behavioral; IQ/aptitude later phase.
  - Long-term, phased. Single user, localStorage + export/import JSON, no DB.

## Approaches evaluated
| Option | Pros | Cons | Verdict |
|---|---|---|---|
| A. Fork a full OSS interview app | Fast UI | None found worth forking (researcher); second app, second deploy, no link to Learn chapters | Rejected |
| B. Separate repo/app | Total isolation | Duplicates design system, PWA, shell; loses deep links | Rejected (YAGNI) |
| C. Module inside existing app, own route + own store + own content dir | Reuses shell/theme/markdown/mermaid/search; isolation via separate store key | Bundle grows (mitigate: lazy routes/chunks) | **Chosen** |
| LLM: BYO key in browser | No server | Key in localStorage, per-provider CORS quirks | Rejected |
| LLM: Vercel function + Vercel AI SDK, provider by env | One code path, swap Gemini↔Claude by env var, key stays server-side | Need passcode guard, network required | **Chosen** |

## Final solution

### Isolation
- Routes `/interview/*` (lazy-loaded), top nav switch Learn | Interview.
- New zustand store `interview-store` persisted under key `cs-hub-interview`. Learn store untouched.
- Content in its own dir (e.g. `src/interview-content/`) so `content-loader` globs (`../content/phase*`) and `validate-content` never see it. Separate validator script.
- Settings: export/import interview JSON (backup across devices).

### Sections
1. **DSA tracker** — spine = NeetCode `.problemSiteData.json` (MIT, 450 problems, NeetCode150/Blind75 flags, pattern, difficulty). Per problem: status, attempts, time taken, own notes/approach, FSRS review due. Pattern pages link to Learn chapters (phase3/4). Optional company-frequency tags from seanprashad/leetcode-patterns (CC BY-NC, ok: app is free non-commercial, needs attribution).
2. **System design practice** — prompt list (URL shortener, chat, feed, payments, VN-flavoured: ride-hailing, e-wallet/MoMo-style, e-commerce flash sale), framework checklist + 45-min timer, link to phase8 case chapters for theory, flashcards from system-design-primer (CC BY 4.0). AI mock interviewer.
3. **Technical Q&A bank** — by stack/topic (Node, Rails, DB, OS, network, FE, security). Global/EN from tech-interview-handbook + front-end-interview-handbook (MIT). VN bank self-authored in Vietnamese. Self-grade → FSRS.
4. **Behavioral (+EQ/situational)** — question bank (MIT HR/biq sets + self-authored VN). **Story bank**: user writes own STAR stories once, tags them to competencies (conflict, failure, leadership, ownership...), reuses across questions. Highest-value feature in this section. AI grades STAR answer against rubric.
5. **Screening & offer** — recruiter screen, self-intro (EN + VI), "why leave", salary negotiation. VN specifics: gross vs net, 13th-month, probation 85%, OT, insurance; remote specifics: async comms, timezone overlap, take-home, contractor vs EOR, USD invoicing. Self-authored.
6. **IQ / aptitude** (later) — language-independent: seeded generators for Raven-style matrices, figure series, odd-one-out, number series/matrix. No authored bank. Optional ARC-AGI (Apache-2.0) later.

### Cross-cutting
- **Today/Review queue**: one FSRS queue (ts-fsrs, MIT) across DSA problems, Q&A cards, flashcards.
- **Market filter**: every item tagged `market: vn | global | both`, `lang: vi | en`.
- **Sources page**: attribution + licenses for imported data (required by CC BY / NC).

### AI (serverless)
- `api/interview-ai.ts` Vercel function, Vercel AI SDK; `AI_PROVIDER=google|anthropic`, `AI_MODEL`, provider keys in Vercel env. Gemini paid is fine (cheap, good Vietnamese); switch to Claude = change env, no code change.
- Guard: `INTERVIEW_AI_PASSCODE` sent as header from client (entered once, stored locally). Max tokens + simple per-request limits.
- Modes: (1) mock interviewer chat, streaming, persona per type (system design / behavioral / technical / HR screen, VN or global, VI or EN); (2) answer grader → structured JSON (score per rubric criterion, missing points, improved answer).
- Transcripts + scores saved to interview store.
- `vercel.json` rewrite `/(.*)` must exclude `/api/` → `/((?!api/).*)`.

## Reuse vs link vs author (from research)
- IMPORT: NeetCode JSON, tech/FE handbooks, HR/biq behavioral sets, system-design-primer flashcards, ts-fsrs.
- LINK OUT only: ByteByteGo 101, karanpratapsingh, arialdomartini (GPL), coding-interview-university, all unlicensed VN repos.
- SELF-AUTHOR: all VN content, screening/salary/remote, rubrics, mock personas.

## Phasing (proposed)
1. Foundation: route + nav, interview store + export/import, Sources page, DSA tracker + FSRS review queue.
2. Behavioral + story bank + Screening/offer content (VN + global).
3. AI function: mock interviewer + grader, wired into behavioral/system design/screening.
4. Technical Q&A banks (import + VN) + System design practice + flashcards.
5. IQ/aptitude.

## Risks
- **Content volume, not code, is the real cost** (VN banks, rubrics, salary notes). Mitigate: LLM-drafted, owner-reviewed, small batches; existing writer-brief workflow.
- AI grading quality varies by model; keep rubric explicit, allow model override via env.
- Passcode is light protection only; acceptable for single user + paid key with spend cap set in provider console.
- License hygiene: never bundle GPL/ND/unlicensed text; NC content only while app stays non-commercial.
- AI needs network; rest of module works offline (PWA).
- Bundle size: lazy-load interview routes and data JSON.

## Success criteria
- Learn progress byte-identical before/after using Interview.
- Daily review queue usable in <10 min/day; DSA tracker covers NeetCode 150.
- Mock interview runs end to end with Gemini; switching to Claude needs only env change.
- `yarn build`, `yarn validate:content`, new interview validator pass.

## Open questions
- Exact LLM model (Gemini 2.x Flash vs Pro) and monthly spend cap.
- Voice practice (Web Speech API) for English speaking — deferred, YAGNI for now.
