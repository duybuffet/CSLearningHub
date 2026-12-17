import { loadBehavioralQuestions, loadCompetencyLabels } from './interview-content-loader';
import { registerReviewSource, type ReviewCardView } from './review-card-source-registry';
import { storiesForQuestion } from './behavioral-question-filters';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useProgressStore } from '@/store/progress-store-with-persist';
import { translateInterview } from '@/lib/interview-ui-strings';

// Story titles are user text inside markdown: escape syntax characters so `snake_case_*x*` renders literally.
const escapeMd = (s: string) => s.replace(/[\\`*_[\]()<>#|]/g, '\\$&');

// A behavioral question comes back as a card: question up front; competencies, your linked stories and the
// strong-answer shape behind "reveal". Practises recalling which story fits.
registerReviewSource({
  kind: 'bq',
  labelKey: 'sourceBq',
  async load(ids) {
    const [questions, labels] = await Promise.all([loadBehavioralQuestions(), loadCompetencyLabels()]);
    const byId = new Map(questions.map((q) => [q.id, q]));
    const lang = useProgressStore.getState().lang; // read only
    const t = (k: Parameters<typeof translateInterview>[1]) => translateInterview(lang, k);
    const { stories } = useInterviewStore.getState();
    const out: Record<string, ReviewCardView> = {};
    for (const id of ids) {
      const q = byId.get(id);
      if (!q) continue;
      const linked = storiesForQuestion(stories, id);
      const storyLines = linked.length ? linked.map((s) => `- ${escapeMd(s.title.replace(/[\r\n]+/g, ' ')) || t('storyUntitled')}`).join('\n') : t('cardNoStories');
      out[id] = {
        title: q.text,
        answerMd: [
          `**${t('cardCompetencies')}:** ${q.competencies.map((c) => labels[c]?.[lang] ?? c).join(', ')}`,
          `**${t('cardYourStories')}:**\n${storyLines}`,
          q.strongAnswerMd,
        ].filter(Boolean).join('\n\n'),
        learnHrefs: q.learnHrefs,
        learnLabelKey: 'learnMore',
      };
    }
    return out;
  },
});
