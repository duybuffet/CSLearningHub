import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { getCurriculum } from '@/lib/content-loader';
import { ProseMarkdownRenderer } from '@/components/topic/prose-markdown-renderer';
import type { InterviewGuide } from '@/types/interview-content-types';
import { CopyableTemplateBlock } from './copyable-template-block';

function chapterTitle(href: string): string {
  const [, , phaseId, slug] = href.split('/');
  return getCurriculum().phases.find((p) => p.id === phaseId)?.weeks.flatMap((w) => w.topics).find((tp) => tp.slug === slug)?.title ?? slug;
}

// Guide body (bundled markdown), "as of" date, verify note, copyable templates and Learn links.
export function InterviewGuideRenderer({ guide }: { guide: InterviewGuide }) {
  const { lang, t } = useInterviewT();
  return (
    <div className="space-y-6">
      <p className="font-sans text-[12.5px] text-text-muted">{t('asOf', { date: new Date(`${guide.asOf}T00:00:00`).toLocaleDateString(lang) })}</p>
      {guide.verifyNote && (
        <aside className="flex gap-2.5 rounded-card border border-edge bg-chip-orange/40 p-3.5 font-sans text-[13.5px] leading-snug text-text-primary">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          <div><p className="font-semibold">{t('verifyHeading')}</p><p className="mt-1 text-text-secondary">{guide.verifyNote}</p></div>
        </aside>
      )}
      <ProseMarkdownRenderer text={guide.bodyMd} className="text-[15px] leading-relaxed" />
      {guide.templates && guide.templates.length > 0 && (
        <div className="space-y-4">
          <h2 className="font-sans text-[16px] font-semibold text-text-primary">{t('templatesHeading')}</h2>
          {guide.templates.map((tpl) => <CopyableTemplateBlock key={tpl.label} label={tpl.label} textMd={tpl.textMd} />)}
        </div>
      )}
      {guide.learnHrefs && guide.learnHrefs.length > 0 && (
        <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-sans text-[13.5px]">
          <span className="text-text-muted">{t('learnMore')}</span>
          {guide.learnHrefs.map((h) => <Link key={h} to={h} className="text-accent underline underline-offset-[3px]">{chapterTitle(h)}</Link>)}
        </p>
      )}
    </div>
  );
}
