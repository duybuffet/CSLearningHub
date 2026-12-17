import { useEffect, useState } from 'react';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { loadRubrics } from '@/lib/interview/interview-content-loader';
import { ProseMarkdownRenderer } from '@/components/topic/prose-markdown-renderer';
import type { GradeResult } from '@/types/interview-ai-contract-types';
import type { GradingRubric } from '@/types/interview-content-types';

// All text here is model output: rendered through the untrusted markdown path (no images, safe links).
export function GradeResultView({ result, rubricId }: { result: GradeResult; rubricId: string }) {
  const { lang, t } = useInterviewT();
  const [rubric, setRubric] = useState<GradingRubric | undefined>();
  useEffect(() => {
    let alive = true;
    loadRubrics().then((r) => alive && setRubric(r[rubricId]), () => undefined);
    return () => {
      alive = false;
    };
  }, [rubricId]);
  const label = (id: string) => rubric?.criteria.find((c) => c.id === id)?.label[lang] ?? id;

  return (
    <div className="space-y-5 font-sans">
      <p className="text-[18px] font-semibold text-text-primary">{t('gradeOverall', { n: result.overall })}</p>
      <section>
        <h3 className="mb-2 text-[14px] font-semibold text-text-primary">{t('gradeCriteria')}</h3>
        <ul className="space-y-2">
          {result.criteria.map((c) => (
            <li key={c.id} className="rounded-btn border border-edge p-2.5">
              <p className="flex items-baseline justify-between gap-3 text-[14px] font-medium text-text-primary">
                <span className="min-w-0">{label(c.id)}</span>
                <span className="shrink-0 tabular-nums text-accent">{c.score}/5</span>
              </p>
              <ProseMarkdownRenderer text={c.comment} untrusted className="mt-1 text-[13.5px]" />
            </li>
          ))}
        </ul>
      </section>
      {result.missingPoints.length > 0 && (
        <section>
          <h3 className="mb-2 text-[14px] font-semibold text-text-primary">{t('gradeMissing')}</h3>
          <ul className="list-disc space-y-1 pl-5 text-[14px] text-text-secondary">
            {result.missingPoints.map((m, i) => <li key={i}><ProseMarkdownRenderer text={m} untrusted inline /></li>)}
          </ul>
        </section>
      )}
      <section>
        <h3 className="mb-2 text-[14px] font-semibold text-text-primary">{t('gradeImproved')}</h3>
        <ProseMarkdownRenderer text={result.improvedAnswer} untrusted className="text-[14.5px]" />
      </section>
    </div>
  );
}
