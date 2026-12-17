import { createBrowserRouter } from 'react-router-dom';
import { AppLayoutShell } from './components/layout/app-layout-shell';
import { HomePage } from './pages/home-page';
import { TopicPage } from './pages/topic-page';
import { interviewRoutes } from './interview-route-table';

// Route table: layout shell wraps home + topic pages + the lazy /interview area.
export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayoutShell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'phase/:phaseId/:topicSlug', element: <TopicPage /> },
      ...interviewRoutes,
    ],
  },
]);
