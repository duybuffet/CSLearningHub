import { Navigate, type RouteObject } from 'react-router-dom';

// Every /interview/* page is its own lazy chunk, so none of it loads (or is parsed) for Learn readers.
// Later phases append their routes here (mock, technical, system-design, aptitude).
function lazyPage(load: () => Promise<Record<string, unknown>>, name: string): Pick<RouteObject, 'lazy'> {
  return { lazy: () => load().then((m) => ({ Component: m[name] as React.ComponentType })) };
}

export const interviewRoutes: RouteObject[] = [
  { path: 'interview', ...lazyPage(() => import('./pages/interview/interview-home-dashboard-page'), 'InterviewHomeDashboardPage') },
  { path: 'interview/today', ...lazyPage(() => import('./pages/interview/interview-review-queue-today-page'), 'InterviewReviewQueueTodayPage') },
  { path: 'interview/dsa', ...lazyPage(() => import('./pages/interview/dsa-tracker-overview-page'), 'DsaTrackerOverviewPage') },
  { path: 'interview/dsa/:patternSlug', ...lazyPage(() => import('./pages/interview/dsa-pattern-problems-page'), 'DsaPatternProblemsPage') },
  { path: 'interview/behavioral', ...lazyPage(() => import('./pages/interview/behavioral-question-bank-page'), 'BehavioralQuestionBankPage') },
  { path: 'interview/behavioral/:questionId', ...lazyPage(() => import('./pages/interview/behavioral-question-detail-page'), 'BehavioralQuestionDetailPage') },
  { path: 'interview/stories', ...lazyPage(() => import('./pages/interview/star-story-bank-page'), 'StarStoryBankPage') },
  { path: 'interview/stories/:storyId', ...lazyPage(() => import('./pages/interview/star-story-edit-page'), 'StarStoryEditPage') },
  { path: 'interview/screening', ...lazyPage(() => import('./pages/interview/screening-guides-page'), 'ScreeningGuidesPage') },
  { path: 'interview/screening/:guideSlug', ...lazyPage(() => import('./pages/interview/screening-guide-detail-page'), 'ScreeningGuideDetailPage') },
  { path: 'interview/mock', ...lazyPage(() => import('./pages/interview/mock-interview-sessions-page'), 'MockInterviewSessionsPage') },
  { path: 'interview/mock/:sessionId', ...lazyPage(() => import('./pages/interview/mock-interview-chat-page'), 'MockInterviewChatPage') },
  { path: 'interview/technical', ...lazyPage(() => import('./pages/interview/technical-topics-page'), 'TechnicalTopicsPage') },
  { path: 'interview/technical/:bankSlug', ...lazyPage(() => import('./pages/interview/technical-question-bank-page'), 'TechnicalQuestionBankPage') },
  { path: 'interview/system-design', ...lazyPage(() => import('./pages/interview/system-design-prompts-page'), 'SystemDesignPromptsPage') },
  { path: 'interview/system-design/flashcards/:deck', ...lazyPage(() => import('./pages/interview/system-design-flashcards-browse-page'), 'SystemDesignFlashcardsBrowsePage') },
  { path: 'interview/system-design/:promptId', ...lazyPage(() => import('./pages/interview/system-design-practice-page'), 'SystemDesignPracticePage') },
  { path: 'interview/aptitude', ...lazyPage(() => import('./pages/interview/aptitude-home-page'), 'AptitudeHomePage') },
  { path: 'interview/aptitude/test/:runId', ...lazyPage(() => import('./pages/interview/aptitude-test-run-page'), 'AptitudeTestRunPage') },
  { path: 'interview/sources', ...lazyPage(() => import('./pages/interview/interview-sources-and-licenses-page'), 'InterviewSourcesAndLicensesPage') },
  { path: 'interview/settings', ...lazyPage(() => import('./pages/interview/interview-settings-page'), 'InterviewSettingsPage') },
  // Unknown /interview/* (including routes from phases not built yet) → interview home
  { path: 'interview/*', element: <Navigate to="/interview" replace /> },
];
