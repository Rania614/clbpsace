import { createBrowserRouter } from 'react-router'
import { PageLoader } from '@/components/ui/PageLoader'
import { AuthLayout } from '@/features/auth/components/AuthLayout'
import { GuestOnly, RequireAuth } from '@/features/auth/components/RouteGuards'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { AppLayout } from './layout/AppLayout'
import { NotFoundPage } from './NotFoundPage'

export const router = createBrowserRouter([
  {
    element: <GuestOnly />,
    hydrateFallbackElement: <PageLoader />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: 'login', element: <LoginPage /> },
          {
            path: 'register',
            lazy: () =>
              import('@/features/auth/pages/RegisterPage').then((m) => ({
                Component: m.RegisterPage,
              })),
          },
          {
            path: 'forgot-password',
            lazy: () =>
              import('@/features/auth/pages/ForgotPasswordPage').then((m) => ({
                Component: m.ForgotPasswordPage,
              })),
          },
        ],
      },
    ],
  },
  {
    element: <RequireAuth />,
    hydrateFallbackElement: <PageLoader />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            index: true,
            lazy: () =>
              import('@/features/dashboard/pages/DashboardPage').then((m) => ({
                Component: m.DashboardPage,
              })),
          },
          {
            path: 'projects',
            lazy: () =>
              import('@/features/projects/pages/ProjectsPage').then((m) => ({
                Component: m.ProjectsPage,
              })),
          },
          {
            path: 'projects/:projectId',
            lazy: () =>
              import('@/features/projects/pages/ProjectLayout').then((m) => ({
                Component: m.ProjectLayout,
              })),
            children: [
              {
                index: true,
                lazy: () =>
                  import('@/features/projects/pages/ProjectOverviewTab').then((m) => ({
                    Component: m.ProjectOverviewTab,
                  })),
              },
              {
                path: 'tasks',
                lazy: () =>
                  import('@/features/projects/pages/ProjectTasksTab').then((m) => ({
                    Component: m.ProjectTasksTab,
                  })),
              },
              {
                path: 'teams',
                lazy: () =>
                  import('@/features/projects/pages/ProjectTeamsTab').then((m) => ({
                    Component: m.ProjectTeamsTab,
                  })),
              },
              {
                path: 'files',
                lazy: () =>
                  import('@/features/projects/pages/ProjectFilesTab').then((m) => ({
                    Component: m.ProjectFilesTab,
                  })),
              },
            ],
          },
          {
            path: 'tasks',
            lazy: () =>
              import('@/features/tasks/pages/TasksPage').then((m) => ({ Component: m.TasksPage })),
          },
          {
            path: 'chats/:projectId?',
            lazy: () =>
              import('@/features/chats/pages/ChatsPage').then((m) => ({ Component: m.ChatsPage })),
          },
          {
            path: 'meetings',
            lazy: () =>
              import('@/features/meetings/pages/MeetingsPage').then((m) => ({
                Component: m.MeetingsPage,
              })),
          },
          {
            path: 'reports',
            lazy: () =>
              import('@/features/reports/pages/ReportsPage').then((m) => ({
                Component: m.ReportsPage,
              })),
          },
          {
            path: 'profile',
            lazy: () =>
              import('@/features/profile/pages/ProfilePage').then((m) => ({
                Component: m.ProfilePage,
              })),
          },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
])
