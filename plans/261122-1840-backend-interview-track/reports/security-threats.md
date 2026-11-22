# security-threats — Threat Modeling & Supply-Chain Security

Files:
- `src/content/phase16/threat-modeling-and-supply-chain-security.json` (phase 16, week 49, icon gear)
- `src/content/vi/phase16/threat-modeling-and-supply-chain-security.json`

Shape: 25 sections, 5 diagrams (four-question loop, DFD with trust boundaries, attack tree,
Shai-Hulud worm sequence, supply-chain entry points), 4 code sections (markdown STRIDE worksheet
[code_concept], package.json json, .npmrc/Bundler/CI bash, hardened GitHub Actions yaml [code_concept]),
1 warning callout, interview section, 10 takeaways, 10 quiz questions (answers at positions C A D B C B D A B C).

## Coverage
- Part 1: when to threat model (plus a 30-min recipe), DFD elements and trust boundaries, STRIDE table
  on an invoice-upload feature (presigned S3 POST → worker → Postgres), attack tree, likelihood × impact,
  4 responses, DREAD's decline, CVSS vs EPSS/KEV, threats → controls, tickets and abuse-case tests, design-doc template.
- Part 2: an incident table (event-stream, strong_password/rest-client, dependency confusion, ua-parser-js,
  xz-utils, tj-actions, Nx s1ngularity, chalk/debug, Shai-Hulud 1 and 2, trivy-action 2026), attack types,
  defenses (lockfiles/`npm ci`/frozen Bundler, audits, cooldown table, npm 12 allowScripts, scopes),
  provenance/Sigstore/trusted publishing, SBOM (CycloneDX/SPDX, EO 14028, EU CRA), SLSA Build L0–L3,
  CI hardening, secrets, container images.
- Doesn't repeat: OWASP attack classes, Rails defaults and Brakeman details, CI basics. It links to those chapters instead.

## Verified facts (sources)
- npm 12 GA on 8 Jul 2026: dependency install scripts blocked by default, `allow-git`/`allow-remote` default `none`
  (github.blog changelog 2026-06-24 "upcoming breaking changes for npm v12"; InfoQ Aug 2026). I checked the
  `allowScripts` format in the npm 12.2.3 source (`@npmcli/arborist/lib/script-allowed.js`). It's a flat map
  spec → true/false, matched against the lockfile's resolved URL. `npm approve-scripts` writes pinned `pkg@x.y.z` keys.
  `strict-allow-scripts`, `min-release-age` (days), `min-release-age-exclude` and `npm sbom --sbom-format` are
  from the npm 12.2.3 config docs (unpkg). npm latest = 12.2.3.
- `min-release-age` added in npm 11.10.0. allow-git is 11.10+, allow-remote 11.15+, warnings from 11.16 (github.blog, InfoQ).
- pnpm `minimumReleaseAge`: minutes, default 1440 (pnpm.io/settings/dependency-resolution). `trustPolicy: no-downgrade`
  is from the same page. Introduced in 10.16 (secondary source).
- Bundler cooldown: `--cooldown N`, `bundle config set cooldown 7`, `BUNDLE_COOLDOWN`, Gemfile `source ..., cooldown: 7`
  (guides.rubygems.org/cooldown). Shipped in Bundler 4.0.13 (blog.rubygems.org 2026-06-03, via search).
- Dependabot `cooldown` default-days 3, doesn't apply to security updates (docs.github.com dependabot options reference).
- npm classic tokens revoked Dec 2025, 90-day cap on write granular tokens, 2FA default (github.blog changelogs Nov/Dec 2025).
- chalk/debug Sep 8 2025, `npmjs.help` phishing (The Register, Sonatype, StepSecurity). Shai-Hulud Sep 2025 (postinstall, ~500 pkgs)
  and 2.0 from Nov 24 2025 (preinstall, ~800 pkgs, 25k+ repos, wiper) (Unit 42, Datadog, Zscaler, The Register).
- xz CVE-2024-3094, 5.6.0/5.6.1, Andres Freund, 29 Mar 2024 (Qualys, Debian tracker).
- trivy-action March 19–20 2026, CVE-2026-33634, 76/77 tags, immutable release survived (Aqua, Snyk).
- Action SHAs pulled live with `gh api`: checkout v7.0.1, setup-node v7.1.0, ruby/setup-ruby v1.343.0,
  aws-actions/configure-aws-credentials v6.3.0.
- From memory, not re-searched: event-stream, ua-parser-js versions, Birsan 2021, rest-client 2019, RubyGems MFA 2022,
  tj-actions (already in the CI/CD chapter), Nx s1ngularity details, SLSA level definitions, GitHub attestations = L2/L3
  with reusable workflows, EU CRA dates (Sep 2026 reporting, Dec 2027 full), DREAD dropped ~2008.

## Unsure / worth a glance
- Yarn `npmMinimalAgeGate`: I state "minutes" only. Duration strings like `3d` may also work, but I didn't confirm that.
- pnpm 10.16 as the minimumReleaseAge version comes from secondary sources. The 1440 default is in the official docs.
- "Microsoft dropped DREAD around 2008" is commonly cited, but there's no single primary source.
- The yaml workflow parses (checked with Ruby Psych), and the bash passes `bash -n`. Neither was executed.

## VI terms glossed
threat modeling (mô hình hóa mối đe dọa), SBOM (danh mục thành phần phần mềm), Mitigate/Avoid/Transfer/Accept
(giảm thiểu/né/chuyển giao/chấp nhận). Kept in English: trust boundary, data-flow diagram, attack tree, cooldown,
provenance, trusted publishing, install script, lockfile, typosquatting, dependency confusion.
The validator warns that curriculum-titles is out of sync. That's for the lead to sync (VI title:
"Threat Modeling & bảo mật chuỗi cung ứng phần mềm (Supply-Chain Security)").
