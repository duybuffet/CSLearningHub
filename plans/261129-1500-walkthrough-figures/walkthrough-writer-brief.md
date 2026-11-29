# Walkthrough figures: writer brief

A **walkthrough** is a small system diagram the reader steps through (Back / Next). Each step is a
full scene: which boxes are shown, which arrows exist, which have moving dots, which boxes are
overloaded / down / dimmed, plus 2–4 sentences explaining that step. The user loved the first one
(Load Balancing) because "đọc rất trực quan": a picture that *changes* teaches a mechanism faster
than a paragraph.

Reference implementation: `src/content/phase8/load-balancing.json`, section #3 (and its overlay
`src/content/vi/phase8/load-balancing.json` #3). Read it first.

## When a topic deserves one

Yes: something **moves or changes over time** between a few components — a request path, a failure
and recovery, a queue filling and draining, a cache miss then hit, a leader election, a deploy
rolling through servers. Max one walkthrough per chapter.

No: static taxonomies, pure code idioms, math, anything a table explains better. Also no if it would
just re-draw an existing mermaid diagram without showing change. Skipping is a fine answer — say why.

## Schema (see `src/types/content-schema-types.ts`)

```json
{
  "type": "walkthrough",
  "title": "Cache-aside, step by step",
  "caption": "Blue dots are requests, green dots are responses. …",
  "nodes": [{ "id": "app", "label": "App server", "sub": "optional 2nd line", "kind": "box|db", "x": 200, "y": 120 }],
  "steps": [{
    "title": "…", "content": "markdown, 2–4 sentences",
    "show": ["app", "db"],
    "edges": [{ "from": "app", "to": "db", "flow": "forward|back|both", "dashed": true, "label": "short" }],
    "state": { "db": "hot|down|dim" },
    "tags": { "db": "≤18 chars" }
  }]
}
```

- `flow` dots: accent = request (forward), green = response (back). Omit `flow` for a static arrow.
- `hot` = busy / the one to look at (blue outline); `down` = failed (red dashed, struck through);
  `dim` = faded (draining, idle, not involved).
- `tags` = a tiny mono note above a box ("CPU 95%", "v2", "miss", "term 3"). Keep ≤ 18 chars.

## Layout rules (the figure is 400×240; boxes are 88×40, centred on x,y)

- Use a grid: columns x ∈ {60, 200, 340}, rows y ∈ {40, 120, 200}. A 4th row (y 40/95/150/205) only
  when no tags are needed. Nodes must stay within x 40–360, y 30–215.
- Labels ≤ 13 characters (box width). Use `sub` for an address/version.
- No arrow may pass through a third box: check every edge as a straight line between centres.
- Nodes that share a position are fine only if never shown in the same step.
- 5–9 steps. Each step should change something visible. Last step can recap the whole picture.
- Node labels, tags and edge labels stay English in both languages (they are scene data).

## Text

- English: plain, concrete, matches what the chapter itself says — do not contradict the chapter or
  introduce claims it doesn't support. Use the chapter's own numbers/names where possible.
- Vietnamese overlay: read the topic's existing `src/content/vi/<file>` to match its tone. Technical
  terms stay in English (request, cache, leader, commit, deploy…), the rest is natural Vietnamese.
  Keep inline `code` spans identical. Same number of steps, one-to-one.

## Insert

1. Write a spec to your scratch dir:
   `{ "file": "phase8/caching-and-cdn.json", "after": <index of the section it follows>, "en": {…}, "vi": { "title", "caption", "steps": [{ "title", "content" }] } }`
   Put it after the section that introduces the concept (usually right after intro/analogy or after
   the explanation it illustrates — never before the intro, never after key_takeaways).
2. `node scripts/insert-walkthrough-section.mjs <spec.json>`
3. `yarn -s validate:content` must show 0 errors and no warnings about your files.
4. Do NOT edit any file other than the topic's EN json and its vi overlay (the script does both).
   Do not commit.
