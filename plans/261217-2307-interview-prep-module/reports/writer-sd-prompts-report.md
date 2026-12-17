# writer-sd-prompts report

Files: src/interview-content/system-design/system-design-practice-prompts.json (12 prompts), system-design-framework-checklist.json (7 steps, 45 min).
Prompts: 7 global, 5 market "both" (ride-hailing, e-wallet, flash-sale, food-delivery, OTP-SMS), all lang en, briefs 69-85 words, 5/5/5 hints each. Validator: 0 errors, 0 warnings for both files.
Unverified / hedged facts: State Bank logging/retention rules (hedged as "check current rules"); telco brandname/SMS rules (hedged); interbank switch left generic (no real API names); 301 vs 302 caching behaviour, Redis Lua atomicity are standard but not source-checked.
Back-of-envelope numbers in hints are illustrative arithmetic (e.g. 100M/month ~ 40 writes/s).
