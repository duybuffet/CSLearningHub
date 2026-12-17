import { loadDsaPatterns, loadDsaProblems } from './interview-content-loader';
import { registerReviewSource, type ReviewCardView } from './review-card-source-registry';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';

// A solved DSA problem comes back as a card: title up front, your notes + LeetCode link behind "reveal".
registerReviewSource({
  kind: 'dsa',
  labelKey: 'sourceDsa',
  async load(ids) {
    const [problems, patterns] = await Promise.all([loadDsaProblems(), loadDsaPatterns()]);
    const bySlug = new Map(problems.map((p) => [p.slug, p]));
    const patternBySlug = new Map(patterns.map((p) => [p.slug, p]));
    const { dsa } = useInterviewStore.getState();
    const out: Record<string, ReviewCardView> = {};
    for (const id of ids) {
      const p = bySlug.get(id);
      if (!p) continue;
      const pattern = patternBySlug.get(p.pattern);
      out[id] = {
        title: p.title,
        promptMd: `${p.difficulty} · ${pattern?.title ?? p.pattern}`,
        answerMd: dsa[id]?.notes,
        externalUrl: p.url,
        learnHrefs: pattern?.learnHrefs,
      };
    }
    return out;
  },
});
