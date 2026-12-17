import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { ProseMarkdownRenderer } from '@/components/topic/prose-markdown-renderer';
import type { DsaProblem } from '@/types/interview-content-types';
import { MAX_NOTES_LENGTH } from '@/store/interview/interview-state-migrations';

// Expanded problem: attempts, last time, notes (markdown, rendered without raw HTML), LeetCode link, review queue.
// Inputs save on every change: blur never fires when the panel unmounts or on iOS button taps.
export function DsaProblemDetailPanel({ problem }: { problem: DsaProblem }) {
  const progress = useInterviewStore((s) => s.dsa[problem.slug]);
  const card = useInterviewStore((s) => s.srs[`dsa:${problem.slug}`]);
  const { bumpDsaAttempt, setDsaTime, setDsaNotes, enrollCard, removeCard } = useInterviewStore.getState();
  const { lang, t } = useInterviewT();
  const [preview, setPreview] = useState(false);
  const cardId = `dsa:${problem.slug}`;
  const fmt = (iso: string) => new Date(iso).toLocaleDateString(lang);

  return (
    <div className="mt-3 space-y-4 rounded-card border border-border-subtle bg-bg-card p-4 font-sans text-[14px]">
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className="btn px-3 py-1.5" onClick={() => bumpDsaAttempt(problem.slug)}>{t('addAttempt')}</button>
        <label className="flex items-center gap-2 text-text-secondary">
          {t('timeMin')}
          <input
            type="number"
            min={0}
            inputMode="numeric"
            defaultValue={progress?.lastTimeMin ?? ''}
            onChange={(e) => setDsaTime(problem.slug, e.target.value === '' ? undefined : Math.max(0, Number(e.target.value)))}
            className="w-20 rounded-btn border border-edge bg-bg-primary px-2 py-1 text-text-primary"
          />
        </label>
        {progress?.lastAttemptAt && <span className="text-[12.5px] text-text-muted">{t('lastAttempt', { when: fmt(progress.lastAttemptAt) })}</span>}
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-text-secondary">{t('notes')}</span>
          <button type="button" className="text-sm text-text-muted hover:text-accent" onClick={() => setPreview((p) => !p)}>
            {preview ? t('edit') : t('preview')}
          </button>
        </div>
        {preview ? (
          <ProseMarkdownRenderer text={progress?.notes || t('noNotesYet')} className="min-h-[6rem] text-[14px]" untrusted />
        ) : (
          <textarea
            value={progress?.notes ?? ''}
            onChange={(e) => setDsaNotes(problem.slug, e.target.value)}
            maxLength={MAX_NOTES_LENGTH}
            placeholder={t('notesPlaceholder')}
            rows={5}
            className="w-full rounded-btn border border-edge bg-bg-primary p-2 text-text-primary placeholder:text-text-muted"
          />
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <a href={problem.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-accent underline decoration-accent/40 underline-offset-[3px] hover:decoration-accent">
          {t('openOnLeetcode')} <ExternalLink size={13} aria-hidden="true" />
        </a>
        {card ? (
          <>
            <span className="text-[12.5px] text-text-muted">{t('inReviewQueue', { when: fmt(card.due) })}</span>
            <button type="button" className="text-sm text-text-muted hover:text-danger" onClick={() => removeCard(cardId)}>{t('removeFromReview')}</button>
          </>
        ) : (
          <button type="button" className="btn px-3 py-1.5" onClick={() => enrollCard(cardId)}>{t('addToReview')}</button>
        )}
      </div>
    </div>
  );
}
