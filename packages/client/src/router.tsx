import { lazy } from 'react';
import {
  createBrowserRouter,
  Navigate,
  type RouteObject,
} from 'react-router-dom';

import AppLayout from './layouts/app-layout';
import AuthLayout from './layouts/auth-layout';
import RootLayout from './layouts/root-layout';
import DirectoryPage from './pages/directory-page';
import ErrorPage from './pages/error-page';
import SignInPage from './pages/sign-in-page';
import NotFoundPage from './pages/not-found-page';
import SignUpPage from './pages/sign-up-page';
import SettingsPage from './pages/settings-page';
import AccountPage from './pages/account-page';
import VerifyEmailPage from './pages/verify-email-page';

const HomePage = lazy(() => import('@/pages/home-page'));
const PostComposerPage = lazy(() => import('@/pages/post-composer-page'));
const ProfilePage = lazy(() => import('@/pages/profile-page'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: 'auth',
        element: <AuthLayout />,
        errorElement: <ErrorPage />,
        children: [
          { index: true, element: <Navigate to="login" replace /> },
          { path: 'login', element: <SignInPage /> },
          { path: 'signup', element: <SignUpPage /> },
          { path: 'verify-email', element: <VerifyEmailPage /> },
        ],
      },
      {
        element: <AppLayout />,
        errorElement: <ErrorPage />,
        children: [
          { index: true, element: <Navigate to="feed" replace /> },
          { path: 'feed', element: <HomePage /> },
          { path: 'directory', element: <DirectoryPage /> },
          {
            path: 'notice-board',
            element: (
              <h1 className="text-2xl font-semibold text-center mt-20">
                App Notice Board Content
              </h1>
            ),
          },
          {
            path: 'educational-hub',
            element: (
              <h1 className="text-2xl font-semibold text-center mt-20">
                App Educational Hub Content
              </h1>
            ),
          },
          { path: 'post/:mode/:type/:id?', element: <PostComposerPage /> },
          { path: 'profile', element: <ProfilePage /> },
          {
            path: 'dashboard',
            element: (
              <h1 className="text-2xl font-semibold text-center mt-20">
                My Dashboard Page
              </h1>
            ),
          },

          {
            path: 'saved-items',
            element: (
              <h1 className="text-2xl font-semibold text-center mt-20">
                Your Saved Items Page
              </h1>
            ),
          },
          {
            path: 'quick-action',
            element: (
              <h1 className="text-2xl font-semibold text-center mt-20">
                Quick Action Page
              </h1>
            ),
          },
          {
            path: 'settings',
            element: <SettingsPage />,
            children: [
              {
                path: 'user-account',
                element: <AccountPage />,
              },
            ],
          },
          {
            path: 'get-help',
            element: (
              <h1 className="text-2xl font-semibold text-center mt-20">
                Get Help Page
              </h1>
            ),
          },
        ],
      },
      // catch-all 404 should be last
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

const router = createBrowserRouter(routes);

export default router;
