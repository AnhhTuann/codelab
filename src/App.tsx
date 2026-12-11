/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LearningProvider } from './context/LearningContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { ToastProvider } from './context/ToastContext';
import { AchievementsPage } from './pages/AchievementsPage';
import { AdminPage } from './pages/AdminPage';
import { AuthPage } from './pages/AuthPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { CoursesPage } from './pages/CoursesPage';
import { DashboardPage } from './pages/DashboardPage';
import { LandingPage } from './pages/LandingPage';
import { LessonWorkspacePage } from './pages/LessonWorkspacePage';
import { MyLearningPage } from './pages/MyLearningPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PracticeChallengePage } from './pages/PracticeChallengePage';
import { PracticePage } from './pages/PracticePage';
import { ProfilePage } from './pages/ProfilePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { SettingsPage } from './pages/SettingsPage';

function AppRoutes() {
  const { path } = useRouter();

  if (path === '/' || path === '') {
    return <LandingPage />;
  }
  if (path === '/login') {
    return <AuthPage mode="login" />;
  }
  if (path === '/register') {
    return <AuthPage mode="register" />;
  }
  if (path === '/forgot-password') {
    return <AuthPage mode="forgot-password" />;
  }
  if (path === '/dashboard') {
    return <DashboardPage />;
  }
  if (path === '/courses') {
    return <CoursesPage />;
  }
  if (path === '/my-learning') {
    return <MyLearningPage />;
  }
  if (path.startsWith('/courses/')) {
    const courseId = decodeURIComponent(path.replace('/courses/', '').split('/')[0]);
    return <CourseDetailPage courseId={courseId} />;
  }
  if (path.startsWith('/learn/')) {
    const parts = path.replace('/learn/', '').split('/');
    const courseId = decodeURIComponent(parts[0] || '');
    const lessonId = decodeURIComponent(parts[1] || '');
    return <LessonWorkspacePage courseId={courseId} lessonId={lessonId} />;
  }
  if (path === '/practice') {
    return <PracticePage />;
  }
  if (path.startsWith('/practice/')) {
    const challengeId = decodeURIComponent(path.replace('/practice/', '').split('/')[0]);
    return <PracticeChallengePage challengeId={challengeId} />;
  }
  if (path === '/projects') {
    return <ProjectsPage />;
  }
  if (path.startsWith('/projects/')) {
    const projectId = decodeURIComponent(path.replace('/projects/', '').split('/')[0]);
    return <ProjectDetailPage projectId={projectId} />;
  }
  if (path === '/achievements') {
    return <AchievementsPage />;
  }
  if (path === '/profile') {
    return <ProfilePage focusSection="profile" />;
  }
  if (path === '/settings') {
    return <SettingsPage />;
  }
  if (path === '/admin') {
    return <AdminPage />;
  }

  return <NotFoundPage attemptedPath={path} />;
}

export default function App() {
  return (
    <ToastProvider>
      <LearningProvider>
        <RouterProvider>
          <AppRoutes />
        </RouterProvider>
      </LearningProvider>
    </ToastProvider>
  );
}
