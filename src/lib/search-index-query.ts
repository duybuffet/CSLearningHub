import type { SearchEntry } from '@/types/search-index-types';
import { allNumberedTopics, type NumberedTopic } from '@/lib/content-loader';
import type { Lang } from '@/types/content-schema-types';

export interface SearchResult {
  chapter: NumberedTopic;
  title: string;
  /** what matched inside the chapter (section heading or term); absent for a title match */
  detail?: string;
  /** link, with #s-<index> when the match is a section */
  href: string;
}

// Lowercase, strip Vietnamese/Latin diacritics, so "giao thuc" finds "giao thức".
export function normalize(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase();
}

function matches(text: string, tokens: string[]): boolean {
  if (!text) return false;
  const n = normalize(text);
  return tokens.every((t) => n.includes(t));
}

// A token that starts a word scores higher than one buried inside a word
function wordStartBonus(text: string, tokens: string[]): number {
  const n = ' ' + normalize(text);
  return tokens.filter((t) => n.includes(' ' + t)).length;
}

let indexPromise: Promise<SearchEntry[]> | null = null;
export function loadSearchIndex(): Promise<SearchEntry[]> {
  indexPromise ??= import('virtual:search-index').then((m) => m.default);
  return indexPromise;
}

/** Best match per chapter: title > section heading > bold term > tagline. */
export function searchChapters(index: SearchEntry[], query: string, lang: Lang, limit = 12): SearchResult[] {
  const tokens = normalize(query).split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];
  const chapters = new Map(allNumberedTopics().map((c) => [c.file, c]));
  const pick = (pair: [string, string]) => (lang === 'vi' && pair[1]) || pair[0];

  const scored: { score: number; result: SearchResult }[] = [];
  for (const entry of index) {
    const chapter = chapters.get(entry.file);
    if (!chapter) continue;
    const title = pick(entry.title);
    let best: { score: number; detail?: string; section?: number } | null = null;
    const consider = (score: number, detail?: string, section?: number) => {
      if (!best || score > best.score) best = { score, detail, section };
    };

    for (const t of entry.title) if (matches(t, tokens)) consider(100 + wordStartBonus(t, tokens) * 5);
    for (const [i, en, vi] of entry.sections)
      for (const h of [en, vi]) if (matches(h, tokens)) consider(60 + wordStartBonus(h, tokens) * 5, (lang === 'vi' && vi) || en, i);
    for (const [i, term] of entry.terms) if (matches(term, tokens)) consider(50 + wordStartBonus(term, tokens) * 5 - term.length / 20, term, i);
    for (const t of entry.tagline) if (matches(t, tokens)) consider(30);

    const found = best as { score: number; detail?: string; section?: number } | null;
    if (found)
      scored.push({
        score: found.score,
        result: {
          chapter,
          title,
          detail: found.detail,
          href: found.section !== undefined ? `${chapter.href}#s-${found.section}` : chapter.href,
        },
      });
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((s) => s.result);
}
