import { Link } from 'react-router-dom';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { MOCK_TYPES } from '@/lib/interview/mock-interview-config';
import { InterviewPageHeader } from '@/components/interview/interview-page-header';
import { MockSessionSetupForm } from '@/components/interview/mock-session-setup-form';

export function MockInterviewSessionsPage() {
  const { lang, t } = useInterviewT();
  const sessions = useInterviewStore((s) => s.aiSessions);
  const grades = useInterviewStore((s) => s.aiGrades);
  const list = Object.values(sessions).sort((a, b) => b.startedAt.localeCompare(a.startedAt));

  return (
    <div className="mx-auto max-w-2xl pb-16">
      <InterviewPageHeader title={t('mockTitle')} lede={t('mockLede')} back={{ to: '/interview', label: t('interviewTitle') }} />
      <MockSessionSetupForm />
      <h2 className="mb-3 mt-10 font-sans text-[16px] font-semibold text-text-primary">{t('pastSessions')}</h2>
      {list.length === 0 ? <p className="font-sans text-[14px] text-text-muted">{t('noSessions')}</p> : (
        <ul className="space-y-2 font-sans">
          {list.map((s) => {
            const grade = s.gradeId ? grades[s.gradeId] : undefined;
            const typeLabel = MOCK_TYPES.find((o) => o.id === s.interviewType)?.label;
            return (
              <li key={s.id} className="flex items-center gap-3 rounded-card border border-edge bg-bg-card p-3">
                <Link to={`/interview/mock/${s.id}`} className="min-w-0 flex-1">
                  <span className="block truncate text-[14.5px] font-medium text-text-primary">{typeLabel ? t(typeLabel) : s.interviewType}{s.topic ? ` · ${s.topic}` : ''}</span>
                  <span className="block text-[12.5px] text-text-muted">
                    {new Date(s.startedAt).toLocaleString(lang)} · {t('sessionMeta', { n: s.messages.length })} · {grade ? t('sessionGraded', { score: grade.result.overall }) : s.endedAt ? t('sessionEnded') : t('sessionOpen')}
                  </span>
                </Link>
                <button type="button" className="text-[13px] text-text-muted hover:text-danger" onClick={() => window.confirm(t('deleteSessionConfirm')) && useInterviewStore.getState().deleteSession(s.id)}>{t('deleteSession')}</button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
