import type { DsaDifficulty, DsaListId, DsaPattern, DsaProblem, Market } from '@/types/interview-content-types';
import type { DsaProblemProgress, DsaStatus, MarketFilter } from '@/types/interview-store-types';

export type DsaListFilter = DsaListId | 'all';

export interface DsaFilters {
  list: DsaListFilter;
  difficulty: DsaDifficulty | 'all';
  status: DsaStatus | 'all';
}

export const DEFAULT_DSA_FILTERS: DsaFilters = { list: 'neetcode150', difficulty: 'all', status: 'all' };

export const statusOf = (progress: Record<string, DsaProblemProgress>, slug: string): DsaStatus => progress[slug]?.status ?? 'todo';

export function filterProblems(problems: DsaProblem[], progress: Record<string, DsaProblemProgress>, f: DsaFilters): DsaProblem[] {
  return problems.filter(
    (p) =>
      (f.list === 'all' || p.lists.includes(f.list)) &&
      (f.difficulty === 'all' || p.difficulty === f.difficulty) &&
      (f.status === 'all' || statusOf(progress, p.slug) === f.status),
  );
}

export interface PatternGroup {
  pattern: DsaPattern;
  problems: DsaProblem[];
  /** solved or in review, out of the problems in the current list (ignores difficulty/status filters) */
  solved: number;
  total: number;
}

const isDone = (s: DsaStatus) => s === 'solved' || s === 'review';

/** Group by pattern (in pattern order). Empty groups are dropped. */
export function groupByPattern(
  problems: DsaProblem[],
  patterns: DsaPattern[],
  progress: Record<string, DsaProblemProgress>,
  f: DsaFilters,
): PatternGroup[] {
  const inList = problems.filter((p) => f.list === 'all' || p.lists.includes(f.list));
  const shown = new Set(filterProblems(problems, progress, f).map((p) => p.slug));
  return [...patterns]
    .sort((a, b) => a.order - b.order)
    .map((pattern) => {
      const all = inList.filter((p) => p.pattern === pattern.slug);
      return {
        pattern,
        problems: all.filter((p) => shown.has(p.slug)),
        solved: all.filter((p) => isDone(statusOf(progress, p.slug))).length,
        total: all.length,
      };
    })
    .filter((g) => g.total > 0);
}

/** Market filter: `both` items show under every market. */
export function byMarket<T extends { market: Market }>(items: T[], filter: MarketFilter): T[] {
  return filter === 'all' ? items : items.filter((i) => i.market === 'both' || i.market === filter);
}
