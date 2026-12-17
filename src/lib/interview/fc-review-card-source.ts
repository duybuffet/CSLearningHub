import { loadFlashcards } from './interview-content-loader';
import { registerReviewSource, type ReviewCardView } from './review-card-source-registry';

// A system design flashcard: the concept up front, the primer's explanation behind "reveal".
registerReviewSource({
  kind: 'fc',
  labelKey: 'sourceFc',
  async load(ids) {
    const byId = new Map((await loadFlashcards()).map((c) => [c.id, c]));
    const out: Record<string, ReviewCardView> = {};
    for (const id of ids) {
      const c = byId.get(id);
      if (c) out[id] = { title: c.front, answerMd: c.back };
    }
    return out;
  },
});
