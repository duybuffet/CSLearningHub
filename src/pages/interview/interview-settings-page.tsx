import { useRef, useState } from 'react';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { downloadBackup, MAX_BACKUP_BYTES, parseBackup } from '@/lib/interview/interview-data-export-import';
import { AiPasscodeSettingsCard } from '@/components/interview/ai-passcode-settings-card';
import { InterviewPageHeader } from '@/components/interview/interview-page-header';

// Export / import of `cs-hub-interview` only. Import validates the file, asks to confirm, then replaces.
export function InterviewSettingsPage() {
  const { t } = useInterviewT();
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const onExport = () => {
    const { marketFilter, dsa, srs, stories, aiSessions, aiGrades, sdAttempts, sdDrafts, aptitudeRuns } = useInterviewStore.getState();
    downloadBackup({ marketFilter, dsa, srs, stories, aiSessions, aiGrades, sdAttempts, sdDrafts, aptitudeRuns });
  };

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    setMessage(null); // drop the previous attempt's result
    try {
      if (file.size > MAX_BACKUP_BYTES) throw new Error('File is larger than 5 MB'); // before reading it into memory
      const data = parseBackup(await file.text());
      const confirmText = t('importConfirm', { problems: Object.keys(data.dsa).length, cards: Object.keys(data.srs).length, stories: Object.keys(data.stories).length });
      if (!window.confirm(confirmText)) return;
      useInterviewStore.getState().replaceAll(data);
      setMessage({ ok: true, text: t('importDone') });
    } catch (e) {
      setMessage({ ok: false, text: t('importFailed', { reason: e instanceof Error ? e.message : String(e) }) });
    } finally {
      if (fileRef.current) fileRef.current.value = ''; // allow re-picking the same file
    }
  };

  return (
    <div className="mx-auto max-w-2xl pb-16">
      <InterviewPageHeader title={t('settingsTitle')} lede={t('settingsLede')} back={{ to: '/interview', label: t('interviewTitle') }} />
      <div className="flex flex-wrap gap-3 font-sans">
        <button type="button" className="btn-primary px-4 py-2 text-[14px]" onClick={onExport}>{t('exportData')}</button>
        <button type="button" className="btn px-4 py-2 text-[14px]" onClick={() => fileRef.current?.click()}>{t('importData')}</button>
        <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
      </div>
      <p className="mt-3 font-sans text-[13px] text-text-muted">{t('exportHint')}</p>
      {message && (
        <p role="status" className={`mt-4 font-sans text-[14px] ${message.ok ? 'text-success' : 'text-danger'}`}>{message.text}</p>
      )}
      <AiPasscodeSettingsCard />
    </div>
  );
}
