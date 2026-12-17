import { useEffect } from 'react';
import { useInterviewT } from '@/lib/interview-ui-strings';
import type { StarStory } from '@/types/interview-store-types';

// Modal list of stories to link to a question; suggested (shared competency) first.
export function StarStoryPickerDialog({ stories, suggestedIds, onPick, onClose }: {
  stories: StarStory[]; suggestedIds: Set<string>; onPick: (id: string) => void; onClose: () => void;
}) {
  const { t } = useInterviewT();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);
  const sorted = [...stories].sort((a, b) => Number(suggestedIds.has(b.id)) - Number(suggestedIds.has(a.id)));

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-3 sm:items-center" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={t('pickStoryTitle')} onClick={(e) => e.stopPropagation()}
        className="max-h-[80vh] w-full max-w-md overflow-y-auto rounded-card border border-edge bg-bg-card p-4 font-sans shadow-pop">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[16px] font-semibold text-text-primary">{t('pickStoryTitle')}</h2>
          <button type="button" className="text-sm text-text-muted hover:text-accent" onClick={onClose}>{t('close')}</button>
        </div>
        {sorted.length === 0 ? <p className="text-sm text-text-muted">{t('pickStoryEmpty')}</p> : (
          <ul className="space-y-2">
            {sorted.map((s) => (
              <li key={s.id}>
                <button type="button" onClick={() => onPick(s.id)} className="btn w-full !justify-start px-3 py-2 text-left text-[14px]">
                  <span className="min-w-0 flex-1 break-words">{s.title || t('storyUntitled')}</span>
                  {suggestedIds.has(s.id) && <span className="chip shrink-0 bg-chip-violet">{t('suggestedStories')}</span>}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
