// Pure helpers (node --test friendly) for bulk-adding cards without flooding day one.

/** Start of the local calendar day `days` days after `now` (DST-safe: uses calendar arithmetic, not 24h steps). */
const startOfDay = (now: Date, days: number) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + days);

/**
 * Due date for each of `count` new cards, spread evenly over `days` days: the first day's cards are due now,
 * later days at the start of that local day, so "3 a day" really shows up that day.
 */
export function spreadDueDates(count: number, days: number, now = new Date()): Date[] {
  const span = Math.max(1, Math.floor(days));
  return Array.from({ length: count }, (_, i) => {
    const k = Math.floor((i * span) / Math.max(1, count));
    return k === 0 ? new Date(now.getTime()) : startOfDay(now, k);
  });
}
