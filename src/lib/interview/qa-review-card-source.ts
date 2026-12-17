import { loadTechQuestions } from './interview-content-loader';
import { registerReviewSource, type ReviewCardView } from './review-card-source-registry';
import { techAnswerMd } from './tech-question-filters';
import { translateInterview } from '@/lib/interview-ui-strings';
import { useProgressStore } from '@/store/progress-store-with-persist';

// A technical question comes back as a card: question up front, answer (+ what a senior adds) behind "reveal".
registerReviewSource({
  kind: 'qa',
  labelKey: 'sourceQa',
  async load(ids) {
    const byId = new Map((await loadTechQuestions()).map((q) => [q.id, q]));
    const seniorLabel = translateInterview(useProgressStore.getState().lang, 'seniorAdds'); // read only
    const out: Record<string, ReviewCardView> = {};
    for (const id of ids) {
      const q = byId.get(id);
      if (q) out[id] = { title: q.question.replace(/`/g, ''), answerMd: techAnswerMd(q, seniorLabel), learnHrefs: q.learnHrefs, learnLabelKey: 'learnMore' };
    }
    return out;
  },
});
