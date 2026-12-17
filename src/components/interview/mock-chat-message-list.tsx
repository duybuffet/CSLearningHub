import { useEffect, useRef } from 'react';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { ProseMarkdownRenderer } from '@/components/topic/prose-markdown-renderer';
import type { AiChatMessage } from '@/types/interview-ai-contract-types';

// Interviewer text is model output (untrusted markdown, no images); candidate text is plain text.
export function MockChatMessageList({ messages, streaming, hideFirstUser, incomplete }: { messages: AiChatMessage[]; streaming?: string; hideFirstUser?: boolean; incomplete?: string }) {
  const { t } = useInterviewT();
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    end.current?.scrollIntoView?.({ block: 'end' });
  }, [messages.length, streaming]);
  const shown = hideFirstUser ? messages.slice(1) : messages; // the canned opening line adds nothing to read

  return (
    <ul className="space-y-3 font-sans" aria-live="polite">
      {shown.map((m, i) => (
        <li key={i} className={m.role === 'user' ? 'ml-6 rounded-card border border-edge bg-bg-card p-3' : 'mr-6 rounded-card border border-border-subtle p-3'}>
          <p className="mb-1 text-[12px] font-semibold uppercase tracking-wide text-text-muted">{m.role === 'user' ? t('youLabel') : t('interviewerLabel')}</p>
          {m.role === 'user' ? <p className="whitespace-pre-wrap break-words text-[14.5px] text-text-primary">{m.content}</p> : <ProseMarkdownRenderer text={m.content} untrusted className="text-[14.5px]" />}
        </li>
      ))}
      {streaming !== undefined && (
        <li className="mr-6 rounded-card border border-border-subtle p-3">
          <p className="mb-1 text-[12px] font-semibold uppercase tracking-wide text-text-muted">{t('interviewerLabel')}</p>
          {streaming ? <ProseMarkdownRenderer text={streaming} untrusted className="text-[14.5px]" /> : <p className="text-[14px] text-text-muted">{t('waitingReply')}</p>}
        </li>
      )}
      {!!incomplete && streaming === undefined && (
        <li className="mr-6 rounded-card border border-dashed border-border-subtle p-3">
          <p className="mb-1 text-[12px] font-semibold uppercase tracking-wide text-text-muted">{t('interviewerLabel')}</p>
          <ProseMarkdownRenderer text={incomplete} untrusted className="text-[14.5px]" />
          <p className="mt-1 text-[12.5px] text-danger">{t('replyIncomplete')}</p>
        </li>
      )}
      <div ref={end} />
    </ul>
  );
}
