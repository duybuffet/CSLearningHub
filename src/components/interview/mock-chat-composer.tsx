import { useState } from 'react';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { AI_LIMITS } from '@/types/interview-ai-contract-types';

interface Props {
  streaming: boolean;
  disabled: boolean;
  onSend: (text: string) => void;
  onStop: () => void;
}

export function MockChatComposer({ streaming, disabled, onSend, onStop }: Props) {
  const { t } = useInterviewT();
  const [text, setText] = useState('');
  const submit = () => {
    const v = text.trim();
    if (!v || streaming || disabled) return;
    onSend(v);
    setText('');
  };
  return (
    <form className="flex flex-col gap-2 font-sans" onSubmit={(e) => { e.preventDefault(); submit(); }}>
      <textarea value={text} rows={4} maxLength={AI_LIMITS.messageChars} disabled={disabled} placeholder={t('composerPlaceholder')} aria-label={t('composerPlaceholder')}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); submit(); } }}
        className="w-full rounded-btn border border-edge bg-bg-primary p-2 text-[14.5px] text-text-primary placeholder:text-text-muted disabled:opacity-60" />
      <div className="flex gap-3">
        {streaming ? (
          <button type="button" className="btn px-4 py-2 text-[14px]" onClick={onStop}>{t('stop')}</button>
        ) : (
          <button type="submit" className="btn-primary px-4 py-2 text-[14px]" disabled={disabled || !text.trim()}>{t('send')}</button>
        )}
      </div>
    </form>
  );
}
