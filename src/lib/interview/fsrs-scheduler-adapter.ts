import { createEmptyCard, fsrs, Rating, type Card, type Grade } from 'ts-fsrs';
import type { SrsCardRecord } from '@/types/interview-store-types';

// Single conversion point between stored records (ISO strings) and ts-fsrs Cards (Dates).
const scheduler = fsrs({ enable_fuzz: true });
/** Fixed by the owner: at most 50 cards per calendar day. */
export const DAILY_REVIEW_CAP = 50;

export { Rating };
export type { Grade };

function toCard(r: SrsCardRecord): Card {
  return { ...r, due: new Date(r.due), last_review: r.last_review ? new Date(r.last_review) : undefined };
}

function fromCard(c: Card): SrsCardRecord {
  return {
    due: c.due.toISOString(),
    stability: c.stability,
    difficulty: c.difficulty,
    elapsed_days: c.elapsed_days,
    scheduled_days: c.scheduled_days,
    learning_steps: c.learning_steps,
    reps: c.reps,
    lapses: c.lapses,
    state: c.state,
    ...(c.last_review && { last_review: c.last_review.toISOString() }),
  };
}

/** A brand-new card, due immediately. */
export function newReviewRecord(now = new Date()): SrsCardRecord {
  return fromCard(createEmptyCard(now));
}

/** Apply a rating and return the rescheduled record. */
export function nextReview(record: SrsCardRecord, rating: Grade, now = new Date()): SrsCardRecord {
  return fromCard(scheduler.next(toCard(record), now, rating).card);
}

/** Interval label per rating button, e.g. "10m", "3d". */
export function previewIntervals(record: SrsCardRecord, now = new Date()): Record<Grade, string> {
  const p = scheduler.repeat(toCard(record), now);
  const fmt = (due: Date) => {
    const min = Math.max(1, Math.round((due.getTime() - now.getTime()) / 60000));
    if (min < 60) return `${min}m`;
    if (min < 60 * 24) return `${Math.round(min / 60)}h`;
    return `${Math.round(min / (60 * 24))}d`;
  };
  return {
    [Rating.Again]: fmt(p[Rating.Again].card.due),
    [Rating.Hard]: fmt(p[Rating.Hard].card.due),
    [Rating.Good]: fmt(p[Rating.Good].card.due),
    [Rating.Easy]: fmt(p[Rating.Easy].card.due),
  };
}

/** Cards due at `now`, oldest first. */
export function dueCardIds(srs: Record<string, SrsCardRecord>, now = new Date()): string[] {
  return Object.entries(srs)
    .filter(([, r]) => new Date(r.due) <= now)
    .sort((a, b) => a[1].due.localeCompare(b[1].due))
    .map(([id]) => id);
}

/**
 * Today's review batch under a per-calendar-day cap. Cards already reviewed today (learning
 * repeats after Again/Hard) don't use up the cap again; every other due card does.
 */
export function todaysReviewBatch(srs: Record<string, SrsCardRecord>, cap = DAILY_REVIEW_CAP, now = new Date()) {
  const today = now.toDateString();
  const reviewedToday = new Set(
    Object.entries(srs)
      .filter(([, r]) => r.last_review && new Date(r.last_review).toDateString() === today)
      .map(([id]) => id),
  );
  const due = dueCardIds(srs, now);
  const repeats = due.filter((id) => reviewedToday.has(id));
  const fresh = due.filter((id) => !reviewedToday.has(id));
  const room = Math.max(0, cap - reviewedToday.size);
  return { queue: [...repeats, ...fresh.slice(0, room)], waiting: Math.max(0, fresh.length - room) };
}
