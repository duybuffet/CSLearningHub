import { useProgressStore } from '@/store/progress-store-with-persist';
import { makeTranslator } from '@/lib/ui-strings';
import type { Lang } from '@/types/content-schema-types';
import { coreEn, coreVi } from './interview-ui-strings-core';
import { dsaEn, dsaVi } from './interview-ui-strings-dsa';
import { behavioralEn, behavioralVi } from './interview-ui-strings-behavioral';
import { screeningEn, screeningVi } from './interview-ui-strings-screening';
import { aiEn, aiVi } from './interview-ui-strings-ai';
import { technicalEn, technicalVi } from './interview-ui-strings-technical';
import { aptitudeEn, aptitudeVi } from './interview-ui-strings-aptitude';
import { aptitudeFiguresEn, aptitudeFiguresVi } from './interview-ui-strings-aptitude-figures';
import { aptitudeRulesEn, aptitudeRulesVi } from './interview-ui-strings-aptitude-rules';

// Interface copy for /interview, same {placeholder} mechanism as ui-strings. Technical terms stay in English.
// Copy is split per area (each file < 200 lines) and merged here into one dictionary per language.
// Language is read (never written) from the Learn store.
const en = { ...coreEn, ...dsaEn, ...behavioralEn, ...screeningEn, ...aiEn, ...technicalEn, ...aptitudeEn, ...aptitudeRulesEn, ...aptitudeFiguresEn };
export type InterviewStringKey = keyof typeof en;

const vi: Record<InterviewStringKey, string> = { ...coreVi, ...dsaVi, ...behavioralVi, ...screeningVi, ...aiVi, ...technicalVi, ...aptitudeVi, ...aptitudeRulesVi, ...aptitudeFiguresVi };

const STRINGS: Record<Lang, Record<InterviewStringKey, string>> = { en, vi };

export const translateInterview = makeTranslator<InterviewStringKey>(STRINGS);

/** Current language (read from the Learn store, never written) + bound translate for interview components. */
export function useInterviewT() {
  const lang = useProgressStore((s) => s.lang);
  return { lang, t: (key: InterviewStringKey, vars?: Record<string, string | number>) => translateInterview(lang, key, vars) };
}
