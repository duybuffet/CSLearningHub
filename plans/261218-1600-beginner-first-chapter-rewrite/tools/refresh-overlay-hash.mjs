// Sets the vi overlay's sourceHash to match the current English chapter.
// Usage: node plans/261218-1600-beginner-first-chapter-rewrite/tools/refresh-overlay-hash.mjs phase3/tries.json
import fs from 'node:fs';
import path from 'node:path';
import { sourceHash } from '../../../scripts/translation-overlay-helpers.mjs';

const rel = process.argv[2];
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../../src/content');
const en = JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));
const viPath = path.join(root, 'vi', rel);
const vi = JSON.parse(fs.readFileSync(viPath, 'utf8'));
vi.sourceHash = sourceHash(en);
fs.writeFileSync(viPath, JSON.stringify(vi, null, 2) + '\n');
console.log(`${rel}: sourceHash ${vi.sourceHash}`);
