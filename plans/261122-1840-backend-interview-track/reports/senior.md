# Senior group report — phase 24 / week 67

Files (EN + VI overlay each):
- `src/content/phase24/domain-driven-design.json` + `src/content/vi/phase24/domain-driven-design.json`
- `src/content/phase24/design-docs-and-technical-decisions.json` + vi
- `src/content/phase24/technical-debt-and-legacy-modernization.json` + vi
- `src/content/phase24/incident-management-and-postmortems.json` + vi

Validators (per slug): validate-content 0 errors / 0 warnings; validate-mermaid 4/4 diagrams parse in each;
validate-translations 0 errors (1 warning each = curriculum-titles out of sync — lead runs sync-translated-titles).

## Domain-Driven Design (23 sections, 4 diagrams, 4 code, quiz BCDABCDACB)
- Strategic: ubiquitous language as boundary detector, Event Storming, subdomain table (core/supporting/generic
  with delivery-app examples), context map as team relationships, ACL = port + adapter + translator.
- Tactical: value objects by default (money in minor units, VND/JPY caveat), aggregates + Vernon's 4 rules,
  sizing (contention vs enforceability, atomic conditional UPDATE for capacity), domain vs integration events,
  outbox vs after_commit, pragmatic repositories in Rails (Active Record) vs Node.
- Modular monolith: Packwerk (`package.yml`, `package_todo.yml`, privacy via packwerk-extensions), Node
  workspaces `exports` + Nx/eslint-plugin-boundaries/dependency-cruiser; context -> service boundaries, overkill cases.
- Avoided repeating phase10 architecture-styles (list of context-map patterns and basic tactical defs are linked, not re-taught).
- Code: TS ACL + TS aggregate (both run on Node 23, outputs in comments verified); Ruby pack aggregate
  (not runnable locally: `Data.define` 3.2+, endless def 3.0+, `enum :status, {...}` Rails 7+ — noted in text;
  used `Money.new` instead of `Data#with` to avoid 3.2 `with`/initialize subtlety); Packwerk YAML.
- Verified: packwerk-extensions hosts the privacy checker for packwerk 3 (rubydoc/rubygems). Unsure: exact default
  public folder (`app/public`) stated from memory of the README.

## Design Docs & Technical Decisions (21 sections, 4 diagrams, 3 markdown templates, quiz BCADBCADBC)
- When to write (effort/blast radius/irreversibility/disagreement), section-by-section anatomy, options
  considered (do-nothing, steelman, boring tech), one-way/two-way doors (Bezos 2015 letter) + how to make doors
  reversible, build vs buy with TCO (illustrative numbers labelled as such), ADRs (Nygard 2011, supersede not edit),
  buy-in (pre-wire, async review, DACI/RACI), disagree and commit (Bezos 2016 letter / Intel) incl. when to escalate,
  communicating to non-engineers.
- Templates: design doc skeleton, filled ADR (Solid Queue for a Rails 8 app, with tripwire), stakeholder decision summary.

## Technical Debt & Legacy Modernization (23 sections, 4 diagrams, 4 code, quiz DBACBDACBD)
- Cunningham 1992 metaphor, Fowler quadrant (2009), kinds of debt, measuring (DORA, lead time per area, libyear,
  bus factor) and money conversion, hotspots (Tornhill), funding models, characterization tests (Feathers 2004),
  branch by abstraction (Hammant ~2007) + flag types + Scientist, strangler fig (Fowler 2004) with data
  single-writer/CDC, rewrite failure modes (Spolsky 2000, Brooks), Rails/Node upgrade playbooks, PM negotiation.
- Code: git hotspot pipeline (run on this repo), TS branch-by-abstraction with shadow + deterministic ramp
  (run, output verified), Minitest characterization/golden-master test (run on Ruby 2.7: 72 combos, quirk values
  500 and 2143 verified; needs `MT_NO_PLUGINS=1` locally only because of an installed Rails plugin), Gemfile dual boot.
- Verified versions (WebSearch, 2026-11-22): Rails 8.1 released 2025-10-22; 8.0 security support ended
  2026-11-07; 8.1 security fixes until 2027-10 (rubyonrails.org maintenance post). Node: one major/year from
  Node 27, all releases LTS; Node 26 Active LTS Oct 2026 (nodejs.org "Evolving the Node.js Release Schedule").
  Node 20 EOL Apr 2026 / Node 22 EOL Apr 2027 from memory of the schedule. next_rails: `next?` / Gemfile.next
  pattern (fastruby/next_rails README); bootboot uses an env var — only named, not detailed.

## Incident Management & Postmortems (22 sections, 4 diagrams, 3 code, quiz BCADBCADBC)
- Severity table + rules, IC/ops/comms/scribe roles and explicit handoffs (ICS analogy), minute-by-minute first
  15 minutes, mitigation toolbox with backfire cases (migrations don't roll back, scaling DB-bound outages,
  restart destroys evidence), comms cadence + status-page states, fully worked Rails incident (Flipper flag ->
  unindexed query on 80M rows -> pool exhaustion), blameless practice, 5 whys vs contributing factors,
  action items that ship, on-call health (Google SRE: ~2 incidents/12h shift, <=25% on-call, ~8-person rotation).
- Deliberately does not repeat phase19 SRE (SLO math, basic phases, postmortem outline are linked).
- Code: bash runbook (kubectl/kamal rollback, `Flipper.disable`, pg_stat_activity, pg_cancel_backend,
  `pumactl thread-backtraces`), status update templates, filled postmortem template. Times cross-checked across
  narrative, sequence diagram, comms template and postmortem.

## VI terms glossed / kept
Kept in English: bounded context, aggregate, invariant, value object, ACL, port/adapter, design doc, ADR,
tripwire, guardrail, non-goal, hotspot, characterization test, golden master, strangler fig, dual boot, canary,
IC, on-call, postmortem, contributing factor, near miss. Glossed once: pure function (hàm thuần), hindsight bias
(thiên kiến nhìn lại), strangler fig (cây đa bóp cổ), seam (điểm nối), shadow (đi kèm) in the on-call section.
Titles: "Domain-Driven Design" kept; others translated descriptively ("Design Doc và quyết định kỹ thuật",
"Technical debt và hiện đại hoá hệ thống legacy", "Quản lý incident và postmortem").
