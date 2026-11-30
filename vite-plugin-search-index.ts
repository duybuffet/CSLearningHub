import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import type { SearchEntry } from './src/types/search-index-types';

// Builds `virtual:search-index` from the content JSON at build/dev time, so the search box can find
// chapters, section headings and bolded terms (EN + vi) without shipping every chapter up front.
// The index is imported lazily, so it is its own chunk and only loads when search opens.

const VIRTUAL_ID = 'virtual:search-index';
const RESOLVED_ID = '\0' + VIRTUAL_ID;

interface Section { title?: string; content?: string; items?: string[] }
interface Topic { title: string; tagline?: string; sections?: Section[] }

const BOLD = /\*\*([^*\n]{3,40})\*\*/g;

// A bolded span is worth indexing when it reads like a term: a few words, mostly letters,
// not a number, a label ending in ':' or a sentence fragment.
function isTerm(text: string): boolean {
  return text.split(/\s+/).length <= 4 && /\p{L}{3}/u.test(text) && !/[:.!?]$/.test(text) && !/^\d/.test(text);
}

function readJson<T>(file: string): T | null {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8')) as T;
  } catch {
    return null;
  }
}

function buildIndex(contentDir: string): SearchEntry[] {
  const curriculum = readJson<{ phases: { weeks: { topics: { file?: string }[] }[] }[] }>(path.join(contentDir, 'curriculum.json'));
  if (!curriculum) return [];
  const files = curriculum.phases.flatMap((p) => p.weeks.flatMap((w) => w.topics.map((t) => t.file))).filter((f): f is string => !!f);

  return files.flatMap((file) => {
    const en = readJson<Topic>(path.join(contentDir, file));
    if (!en) return [];
    const vi = readJson<Topic>(path.join(contentDir, 'vi', file));
    const sections = en.sections ?? [];
    // First occurrence of each bolded term, EN then vi
    const termList: [number, string][] = [];
    const seen = new Set<string>();
    for (const secs of [sections, vi?.sections ?? []])
      secs.forEach((s, i) => {
        const text = [s.content, ...(s.items ?? [])].filter(Boolean).join('\n');
        for (const m of text.matchAll(BOLD)) {
          const term = m[1].trim();
          const key = term.toLowerCase();
          if (seen.has(key) || !isTerm(term)) continue;
          seen.add(key);
          termList.push([i, term]);
        }
      });

    return [
      {
        file,
        title: [en.title, vi?.title ?? ''],
        tagline: [en.tagline ?? '', vi?.tagline ?? ''],
        sections: sections.flatMap((s, i): [number, string, string][] =>
          s.title ? [[i, s.title, vi?.sections?.[i]?.title ?? '']] : [],
        ),
        terms: termList,
      },
    ];
  });
}

export function searchIndexPlugin(contentDir: string): Plugin {
  return {
    name: 'search-index',
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : undefined;
    },
    load(id) {
      if (id !== RESOLVED_ID) return undefined;
      return `export default ${JSON.stringify(buildIndex(contentDir))};`;
    },
    // Dev: rebuild the index when content changes
    handleHotUpdate({ file, server }) {
      if (!file.startsWith(contentDir) || !file.endsWith('.json')) return;
      const mod = server.moduleGraph.getModuleById(RESOLVED_ID);
      if (mod) server.moduleGraph.invalidateModule(mod);
    },
  };
}
