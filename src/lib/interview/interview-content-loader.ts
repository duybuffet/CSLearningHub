import type { Competency } from '@/lib/interview/behavioral-competencies';
import type { AptitudePreset, BehavioralQuestion, DsaPattern, DsaProblem, Flashcard, FrameworkStep, GradingRubric, InterviewGuide, InterviewSource, SystemDesignPrompt, TechBank, TechQuestion } from '@/types/interview-content-types';

// Interview content lives outside the Learn globs. Each JSON is its own lazy chunk (precached by the PWA);
// results are memoized so re-visiting a page doesn't re-parse.
const modules = import.meta.glob('../../interview-content/**/*.json', { import: 'default' });

const cache = new Map<string, Promise<unknown>>();

function load<T>(fileName: string): Promise<T> {
  let hit = cache.get(fileName);
  if (!hit) {
    const loader = Object.entries(modules).find(([key]) => key.endsWith(`/${fileName}`))?.[1];
    hit = loader ? loader() : Promise.reject(new Error(`Interview content "${fileName}" not found`));
    // Don't cache failures (e.g. offline) — let the next visit retry
    hit.catch(() => cache.delete(fileName));
    cache.set(fileName, hit);
  }
  return hit as Promise<T>;
}

export const loadDsaProblems = async () => (await load<{ items: DsaProblem[] }>('neetcode-dsa-problems.json')).items;
export const loadDsaPatterns = () => load<DsaPattern[]>('dsa-patterns-with-learn-links.json');
export const loadSources = () => load<InterviewSource[]>('interview-content-sources-registry.json');

const items = async <T>(fileName: string) => (await load<{ items: T[] }>(fileName)).items;
type GuidanceOverlay = { items: Record<string, Pick<BehavioralQuestion, 'assessesMd' | 'strongAnswerMd'>> };

// Imported questions carry upstream question text only; our own original assesses/answer guidance lives in an
// overlay keyed by question id (sourceId "original") and is merged here. Guidance on the question itself wins.
export const loadBehavioralQuestions = async () => {
  const [global, vn, overlay] = await Promise.all([
    items<BehavioralQuestion>('behavioral-questions-global-en.json'),
    items<BehavioralQuestion>('behavioral-questions-vn-vi.json'),
    load<GuidanceOverlay>('behavioral-original-guidance-overlay.json'),
  ]);
  return [...global, ...vn].map((q) => {
    const o = overlay.items[q.id];
    return o ? { ...q, assessesMd: q.assessesMd ?? o.assessesMd, strongAnswerMd: q.strongAnswerMd ?? o.strongAnswerMd } : q;
  });
};
export const loadCompetencyLabels = () => load<Record<Competency, { en: string; vi: string }>>('competency-labels.json');
export const loadScreeningGuides = async () =>
  (await Promise.all([
    items<InterviewGuide>('screening-guides-vn-vi.json'),
    items<InterviewGuide>('screening-guides-global-en.json'),
    items<InterviewGuide>('self-intro-templates.json'),
  ])).flat();

const RUBRIC_FILES = ['star-behavioral-answer-rubric.json', 'system-design-interview-rubric.json', 'technical-answer-rubric.json', 'hr-screen-rubric.json'];
/** Rubrics by id: the client only needs criterion labels; the server holds its own copy for grading. */
export const loadRubrics = async (): Promise<Record<string, GradingRubric>> =>
  Object.fromEntries((await Promise.all(RUBRIC_FILES.map((f) => load<GradingRubric>(f)))).map((r) => [r.id, r]));

// ---- Technical Q&A, system design practice, flashcards (Phase 4) ----
export const loadTechBanks = async () => (await load<TechBank[]>('tech-question-banks-index.json')).slice().sort((a, b) => a.order - b.order);
/** Every question of every bank (each JSON is its own lazy chunk; the bank page filters by topic). */
export const loadTechQuestions = async () =>
  (await Promise.all(['frontend-questions-global-en.json', 'frontend-questions-vn-vi.json', 'backend-app-questions-vn-vi.json', 'backend-infra-questions-vn-vi.json', 'dsa-cheatsheet-cards-global-en.json'].map((f) => items<TechQuestion>(f)))).flat();
export const loadSdPrompts = () => items<SystemDesignPrompt>('system-design-practice-prompts.json');
export const loadFrameworkSteps = async () => (await load<{ steps: FrameworkStep[] }>('system-design-framework-checklist.json')).steps;
export const loadFlashcards = () => items<Flashcard>('system-design-primer-flashcards.json');
export const loadDsaCheatsheetCards = () => items<TechQuestion>('dsa-cheatsheet-cards-global-en.json');

// ---- Aptitude presets (Phase 5). The questions themselves are generated, not stored. ----
export const loadAptitudePresets = () => items<AptitudePreset>('aptitude-test-presets.json');
