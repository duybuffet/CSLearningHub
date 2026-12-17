import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { ProseMarkdownRenderer } from '@/components/topic/prose-markdown-renderer';

// A fill-in script with a Copy button (copies the raw markdown text).
export function CopyableTemplateBlock({ label, textMd }: { label: string; textMd: string }) {
  const { t } = useInterviewT();
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(textMd);
      setState('copied');
    } catch {
      setState('failed');
    }
    setTimeout(() => setState('idle'), 2500);
  };
  return (
    <section className="rounded-card border border-edge bg-bg-card p-4 font-sans">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-[15px] font-semibold text-text-primary">{label}</h3>
        <button type="button" onClick={copy} className="btn shrink-0 px-3 py-1.5 text-[13px]">
          {state === 'copied' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          {state === 'copied' ? t('copied') : t('copy')}
        </button>
      </div>
      <ProseMarkdownRenderer text={textMd} className="text-[14.5px]" />
      <p role="status" className="mt-2 text-[12.5px] text-danger">{state === 'failed' ? t('copyFailed') : ''}</p>
    </section>
  );
}
