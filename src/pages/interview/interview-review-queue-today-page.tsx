import { useEffect, useState } from 'react';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { DAILY_REVIEW_CAP as DAILY_CAP, dueCardIds, todaysReviewBatch, type Grade } from '@/lib/interview/fsrs-scheduler-adapter';
import { getReviewSource, type ReviewCardView, type ReviewSourceKind } from '@/lib/interview/review-card-source-registry';
import { InterviewPageHeader } from '@/components/interview/interview-page-header';
import { ReviewFlashcard } from '@/components/interview/review-flashcard';

type Views = Record<string, ReviewCardView>; // key = full card id ("dsa:two-sum")

// Due cards across sources, at most DAILY_CAP per calendar day. The batch is fixed once content has
// loaded, so rating a card (which moves its due date) doesn't reshuffle the cards still waiting.
// Cards whose content no longer exists are left out before the cap, so they never take a slot.
export function InterviewReviewQueueTodayPage() {
  const { t } = useInterviewT();
  const srs = useInterviewStore((s) => s.srs);
  const rateCard = useInterviewStore((s) => s.rateCard);
  const [due] = useState(() => dueCardIds(useInterviewStore.getState().srs));
  const [views, setViews] = useState<Views | null>(null);
  const [batch, setBatch] = useState<ReturnType<typeof todaysReviewBatch> | null>(null);
  const [failed, setFailed] = useState(false);
  const [done, setDone] = useState(0);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      await import('@/lib/interview/review-card-sources-index'); // registers every source
      const byKind = new Map<ReviewSourceKind, string[]>();
      for (const id of due) {
        const [kind, ...rest] = id.split(':');
        byKind.set(kind as ReviewSourceKind, [...(byKind.get(kind as ReviewSourceKind) ?? []), rest.join(':')]);
      }
      const out: Views = {};
      for (const [kind, ids] of byKind) {
        const loaded = (await getReviewSource(kind)?.load(ids)) ?? {};
        for (const [id, view] of Object.entries(loaded)) out[`${kind}:${id}`] = view;
      }
      if (cancelled) return;
      const all = useInterviewStore.getState().srs;
      const dueSet = new Set(due);
      setBatch(todaysReviewBatch(Object.fromEntries(Object.entries(all).filter(([id]) => !dueSet.has(id) || out[id]))));
      setViews(out);
    })().catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [due]);

  const queue = batch?.queue ?? [];
  const waiting = batch?.waiting ?? 0;
  const playable = views ? queue.filter((id) => views[id] && srs[id]) : [];
  const currentId = playable[done];
  const current = currentId ? views?.[currentId] : undefined;
  const kind = currentId?.split(':')[0] as ReviewSourceKind | undefined;
  const sourceLabel = kind && getReviewSource(kind) ? t(getReviewSource(kind)!.labelKey) : '';
  const onRate = (g: Grade) => {
    rateCard(currentId!, g);
    setDone((d) => d + 1);
  };

  return (
    <div className="mx-auto max-w-2xl pb-16">
      <InterviewPageHeader title={t('todayTitle')} lede={t('todayLede')} back={{ to: '/interview', label: t('interviewTitle') }} />
      {failed ? (
        <p className="font-sans text-sm text-text-secondary">{t('loadFailed')}</p>
      ) : !views ? (
        due.length > 0 && <p className="font-sans text-sm text-text-muted">{t('loading')}</p>
      ) : current && currentId && srs[currentId] ? (
        <>
          <p className="mb-3 font-sans text-sm tabular-nums text-text-muted">{t('cardOf', { i: done + 1, n: playable.length })}</p>
          <ReviewFlashcard key={currentId} view={current} record={srs[currentId]} sourceLabel={sourceLabel} onRate={onRate} />
          {waiting > 0 && <p className="mt-4 font-sans text-[13px] text-text-muted">{t('moreInQueue', { n: waiting, cap: DAILY_CAP })}</p>}
        </>
      ) : null}
      {(due.length === 0 || (views && !current)) && !failed && (
        <p className="font-sans text-[15px] text-text-secondary">
          {waiting > 0 ? t('dailyCapReached', { cap: DAILY_CAP, n: waiting }) : t('allCaughtUp')}
        </p>
      )}
    </div>
  );
}
