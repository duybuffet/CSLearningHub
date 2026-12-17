import { useCallback, useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { AiClientError, gradeAnswer, streamMockReply, type AiErrorKind } from '@/lib/interview/interview-ai-client';
import { MOCK_TYPES, RUBRIC_FOR_TYPE } from '@/lib/interview/mock-interview-config';
import { AI_LIMITS } from '@/types/interview-ai-contract-types';
import type { MockSession } from '@/types/interview-store-types';
import { InterviewPageHeader } from '@/components/interview/interview-page-header';
import { MockChatMessageList } from '@/components/interview/mock-chat-message-list';
import { MockChatComposer } from '@/components/interview/mock-chat-composer';
import { GradeResultView } from '@/components/interview/grade-result-view';
import { AiErrorNotice } from '@/components/interview/ai-error-notice';

/** Labelled transcript for the grader; the tail is kept when it exceeds the answer cap. */
function transcriptFor(s: MockSession): { question: string; answer: string } {
  const lines = s.messages.slice(1).map((m) => `${m.role === 'user' ? 'Candidate' : 'Interviewer'}: ${m.content}`).join('\n\n');
  const head = `Mock ${s.interviewType} interview${s.topic ? ` on: ${s.topic}` : ''}. Grade the Candidate's answers (the Interviewer lines are context).`;
  return { question: head.slice(0, AI_LIMITS.questionChars), answer: lines.slice(-AI_LIMITS.answerChars) };
}

function Chat({ session }: { session: MockSession }) {
  const { t } = useInterviewT();
  const grade = useInterviewStore((s) => (session.gradeId ? s.aiGrades[session.gradeId] : undefined));
  const [streaming, setStreaming] = useState<string | undefined>();
  const [partial, setPartial] = useState(''); // text received before a failed stream: shown as incomplete, never saved
  const [error, setError] = useState<AiErrorKind | null>(null);
  const [grading, setGrading] = useState(false);
  const abort = useRef<AbortController | null>(null);
  const started = useRef(false);
  const run = useRef(0);
  const [stalled, setStalled] = useState(() => session.messages.length > 1 && session.messages[session.messages.length - 1].role === 'user'); // true when reopened mid-turn, or when a reply produced nothing (error / Stop): offer Retry
  const busy = streaming !== undefined;
  const last = session.messages[session.messages.length - 1];
  const ended = !!session.endedAt;
  const full = session.messages.length >= AI_LIMITS.messages;

  // Stream the interviewer's reply to the last (user) message. The text is committed to the store once, when the turn ends.
  // `run` ids make a superseded call (React StrictMode re-mount, retry) a no-op instead of clobbering the newer one.
  const reply = useCallback(async () => {
    const mine = ++run.current;
    const ctrl = new AbortController();
    abort.current = ctrl;
    setError(null);
    setStalled(false);
    setPartial('');
    setStreaming('');
    let text = '';
    let failed = false;
    try {
      await streamMockReply(
        { mode: 'chat', interviewType: session.interviewType, market: session.market, replyLang: session.replyLang, topic: session.topic, messages: session.messages },
        (piece) => run.current === mine && setStreaming((text += piece)),
        ctrl.signal,
      );
    } catch (e) {
      failed = !(e instanceof AiClientError && e.kind === 'aborted');
      if (run.current === mine) setError(failed ? (e instanceof AiClientError ? e.kind : 'network') : null);
    } finally {
      if (run.current === mine) {
        if (failed) setPartial(text); // a broken stream is not a finished turn
        else if (text.trim()) useInterviewStore.getState().appendMessage(session.id, { role: 'assistant', content: text });
        setStalled(failed || !text.trim());
        setStreaming(undefined);
      }
    }
  }, [session]);

  // Fresh session: ask for the opening question once.
  useEffect(() => {
    if (!started.current && !ended && session.messages.length === 1) {
      started.current = true;
      void reply();
    }
  }, [ended, session.messages.length, reply]);
  useEffect(
    () => () => {
      abort.current?.abort();
      started.current = false; // StrictMode's simulated unmount must allow the opening request to run again
    },
    [],
  );

  const send = (text: string) => {
    useInterviewStore.getState().appendMessage(session.id, { role: 'user', content: text });
    started.current = true;
  };
  // After appendMessage the session prop changes; reply when the last message is the user's and nothing is running.
  const pending = !ended && !busy && !error && !stalled && last?.role === 'user' && session.messages.length > 1 && started.current;
  useEffect(() => {
    if (pending) void reply();
  }, [pending, reply]);

  const endAndGrade = async () => {
    setError(null);
    setGrading(true);
    try {
      const rubricId = RUBRIC_FOR_TYPE[session.interviewType];
      const { question, answer } = transcriptFor(session);
      const result = await gradeAnswer({ mode: 'grade', rubricId, replyLang: session.replyLang, question, answer });
      const store = useInterviewStore.getState();
      const gradeId = store.saveGrade({ itemId: session.id, rubricId, question, answer, result });
      store.endSession(session.id, gradeId);
    } catch (e) {
      setError(e instanceof AiClientError ? e.kind : 'network');
    } finally {
      setGrading(false);
    }
  };

  const retry = () => {
    setError(null);
    if (last?.role === 'user') void reply();
  };

  return (
    <div className="space-y-5">
      <MockChatMessageList messages={session.messages} streaming={streaming} incomplete={error ? partial : ''} hideFirstUser />
      {(error || (stalled && !busy && !ended && last?.role === 'user')) && (
        <div className="space-y-2">
          {error && <AiErrorNotice kind={error} />}
          {!ended && !busy && last?.role === 'user' && <button type="button" className="btn px-3 py-1.5 font-sans text-[14px]" onClick={retry}>{t('retryReply')}</button>}
        </div>
      )}
      {ended ? (
        <div className="space-y-4">
          <p className="font-sans text-[14px] text-text-muted">{t('sessionEnded')}</p>
          {grade && <GradeResultView result={grade.result} rubricId={grade.rubricId} />}
        </div>
      ) : (
        <>
          {full && <p className="font-sans text-[13.5px] text-text-secondary">{t('sessionLimitReached')}</p>}
          <MockChatComposer streaming={busy} disabled={full || grading || last?.role === 'user'} onSend={send} onStop={() => abort.current?.abort()} />
          <button type="button" className="btn px-4 py-2 font-sans text-[14px]" disabled={grading || busy || session.messages.length < 3} onClick={endAndGrade}>{grading ? t('gradingTranscript') : t('endAndGrade')}</button>
          <p className="font-sans text-[12.5px] text-text-muted">{t('gradeSentNote')}</p>
        </>
      )}
    </div>
  );
}

export function MockInterviewChatPage() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const { t } = useInterviewT();
  const session = useInterviewStore((s) => (sessionId ? s.aiSessions[sessionId] : undefined));
  const back = { to: '/interview/mock', label: t('backToMock') };
  const typeLabel = session && MOCK_TYPES.find((o) => o.id === session.interviewType)?.label;
  return (
    <div className="mx-auto max-w-2xl pb-16">
      {session ? (
        <>
          <InterviewPageHeader title={typeLabel ? t(typeLabel) : session.interviewType} lede={session.topic} back={back} />
          <Chat key={session.id} session={session} />
        </>
      ) : <InterviewPageHeader title={t('sessionNotFound')} back={back} />}
    </div>
  );
}
