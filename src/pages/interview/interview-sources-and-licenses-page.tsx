import { ExternalLink } from 'lucide-react';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { useInterviewContent } from '@/hooks/use-interview-content';
import { loadSources } from '@/lib/interview/interview-content-loader';
import { InterviewPageHeader } from '@/components/interview/interview-page-header';
import { InterviewContentStatus } from '@/components/interview/interview-content-status';

// Every dataset/library behind the interview area: license, pinned commit, what it is used for, attribution text.
export function InterviewSourcesAndLicensesPage() {
  const { lang, t } = useInterviewT();
  const content = useInterviewContent(loadSources);
  return (
    <div className="mx-auto max-w-3xl pb-16">
      <InterviewPageHeader title={t('sourcesTitle')} lede={t('sourcesLede')} back={{ to: '/interview', label: t('interviewTitle') }} />
      <InterviewContentStatus state={content}>
        {(sources) => (
          <ul className="space-y-4 font-sans">
            {sources.map((s) => (
              <li key={s.id} className="rounded-card border border-border-subtle bg-bg-card p-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h2 className="min-w-0 text-[15px] font-semibold text-text-primary">{s.name}</h2>
                  {s.licenseUrl ? (
                    <a href={s.licenseUrl} target="_blank" rel="noopener noreferrer" className="chip bg-chip-violet underline underline-offset-[3px]">{s.license} <ExternalLink size={11} className="ml-1 inline" aria-hidden="true" /></a>
                  ) : (
                    <span className="chip bg-chip-violet">{s.license}</span>
                  )}
                  {s.license === 'CC-BY-NC-4.0' && <span className="chip bg-chip-orange">{t('nonCommercial')}</span>}
                </div>
                {s.id !== 'original' && (
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1.5 break-all text-[13px] text-accent underline underline-offset-[3px]">
                    {s.url} <ExternalLink size={12} className="shrink-0" aria-hidden="true" />
                  </a>
                )}
                <dl className="mt-3 space-y-2 text-[13.5px] leading-snug text-text-secondary">
                  <div><dt className="inline font-semibold text-text-primary">{t('colUsedFor')}: </dt><dd className="inline">{s.usedFor}</dd></div>
                  {s.commit && (
                    <div>
                      <dt className="inline font-semibold text-text-primary">{t('colCommit')}: </dt>
                      <dd className="inline break-all tabular-nums">{s.commit.slice(0, 12)}{s.importedAt ? ` (${new Date(s.importedAt).toLocaleDateString(lang)})` : ''}</dd>
                    </div>
                  )}
                  <div><dt className="inline font-semibold text-text-primary">{t('colAttribution')}: </dt><dd className="inline">{s.attribution}</dd></div>
                </dl>
              </li>
            ))}
          </ul>
        )}
      </InterviewContentStatus>
    </div>
  );
}
