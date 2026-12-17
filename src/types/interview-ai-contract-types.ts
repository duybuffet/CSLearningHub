// Request/response contract of POST /api/interview-ai. Type-only: imported by the client and by `api/`.
// Prompts and rubrics are chosen server-side; the client only sends ids/enums and user text.
export type MockInterviewType = 'system-design' | 'behavioral' | 'technical' | 'hr-screen';
export type AiMarket = 'vn' | 'global';
export type AiReplyLang = 'vi' | 'en';

export interface AiChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export type InterviewAiRequest =
  | { mode: 'ping' }
  | { mode: 'chat'; interviewType: MockInterviewType; market: AiMarket; replyLang: AiReplyLang; topic?: string; messages: AiChatMessage[] }
  | { mode: 'grade'; rubricId: string; replyLang: AiReplyLang; question: string; answer: string };

/** Scores are integers 1-5. */
export interface GradeResult {
  overall: number;
  criteria: { id: string; score: number; comment: string }[];
  missingPoints: string[];
  improvedAnswer: string;
}

export type AiErrorCode = 'bad_request' | 'unauthorized' | 'not_configured' | 'upstream_failed' | 'method_not_allowed';

export const AI_PASSCODE_HEADER = 'x-interview-passcode';

// Shared request limits (server enforces, client mirrors them as maxLength)
export const AI_LIMITS = {
  bodyBytes: 32 * 1024,
  messages: 24,
  messageChars: 4_000,
  answerChars: 6_000,
  questionChars: 1_000,
  topicChars: 300,
  chatMaxOutputTokens: 800,
  gradeMaxOutputTokens: 1_500,
} as const;
