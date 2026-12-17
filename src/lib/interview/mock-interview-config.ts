import type { AiReplyLang, MockInterviewType } from '@/types/interview-ai-contract-types';
import type { InterviewStringKey } from '@/lib/interview-ui-strings';

export const MOCK_TYPES: { id: MockInterviewType; label: InterviewStringKey }[] = [
  { id: 'system-design', label: 'typeSystemDesign' },
  { id: 'behavioral', label: 'typeBehavioral' },
  { id: 'technical', label: 'typeTechnical' },
  { id: 'hr-screen', label: 'typeHrScreen' },
];

export const isMockType = (v: unknown): v is MockInterviewType => MOCK_TYPES.some((t) => t.id === v);

/** Rubric used to grade a whole mock session of each type (ids from src/interview-content/rubrics). */
export const RUBRIC_FOR_TYPE: Record<MockInterviewType, string> = {
  'system-design': 'system-design',
  behavioral: 'behavioral-star',
  technical: 'technical-qa',
  'hr-screen': 'hr-screen',
};

/** The candidate's first message, in the interviewer's reply language (not the UI language). */
export const OPENING_LINE: Record<AiReplyLang, string> = {
  en: 'Hi, I am ready. Please start the interview.',
  vi: 'Chào bạn, mình đã sẵn sàng. Bạn bắt đầu buổi phỏng vấn nhé.',
};

export const MAX_TOPIC_INPUT = 300;
