import type { TechQuestion, TechTopic } from '@/types/interview-content-types';

export const isTechTopic = (v: string | undefined, banks: { slug: TechTopic }[]): v is TechTopic => !!v && banks.some((b) => b.slug === v);

/** Answer shown on the card and in the Today queue: short answer, then what a senior adds. */
export const techAnswerMd = (q: TechQuestion, seniorLabel = 'Senior adds'): string =>
  q.seniorAddsMd ? `${q.answerMd}\n\n**${seniorLabel}:**\n\n${q.seniorAddsMd}` : q.answerMd;

const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();

/** Case- and diacritic-insensitive match on the question text, so "cau hoi" finds "câu hỏi". */
export const matchesText = (q: TechQuestion, text: string) => !text.trim() || fold(q.question).includes(fold(text.trim()));

export const countByTopic = (qs: TechQuestion[]) => {
  const m = new Map<TechTopic, TechQuestion[]>();
  for (const q of qs) m.set(q.topic, [...(m.get(q.topic) ?? []), q]);
  return m;
};
