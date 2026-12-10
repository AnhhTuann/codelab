/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LearningProvider } from './context/LearningContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { CoursesPage } from './pages/CoursesPage';
import { DashboardPage } from './pages/DashboardPage';
import { LandingPage } from './pages/LandingPage';
import { LessonWorkspacePage } from './pages/LessonWorkspacePage';
import { PracticePage } from './pages/PracticePage';
import { ProfilePage } from './pages/ProfilePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { SettingsPage } from './pages/SettingsPage';

function AppRoutes() {
  const { path } = useRouter();

  if (path === '/' || path === '') {
    return <LandingPage />;
  }
  if (path === '/dashboard') {
    return <DashboardPage />;
  }
  if (path === '/courses') {
    return <CoursesPage />;
  }
  if (path === '/my-learning') {
    return <CoursesPage enrolledOnly />;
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
  if (path === '/projects') {
    return <ProjectsPage />;
  }
  if (path === '/profile') {
    return <ProfilePage focusSection="profile" />;
  }
  if (path === '/achievements') {
    return <ProfilePage focusSection="achievements" />;
  }
  if (path === '/settings') {
    return <SettingsPage />;
  }

  return <LandingPage />;
}

export default function App() {
  return (
    <LearningProvider>
      <RouterProvider>
        <AppRoutes />
      </RouterProvider>
    </LearningProvider>
  );
}
