import {
  createBrowserRouter,
  Navigate,
  type RouteObject,
} from 'react-router-dom';
import RootLayout from './layouts/root-layout';
import AuthLayout from './layouts/auth-layout';
import AppLayout from './layouts/app-layout';
import LoginPage from './pages/login-page';
import SignupPage from './pages/signup-page';
import DirectoryPage from './pages/directory-page';
import { lazy } from 'react';

const HomePage = lazy(() => import('@/pages/home-page'));
const PostCreatorPage = lazy(() => import('@/pages/post-creator-page'));
const ProfilePage = lazy(() => import('@/pages/profile-page'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <div>not found page</div>,
    children: [
      {
        path: 'auth',
        element: <AuthLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="login" replace />,
          },
          {
            path: 'login',
            element: <LoginPage />,
          },
          {
            path: 'signup',
            element: <SignupPage />,
          },
        ],
      },
      {
        index: true,
        element: <Navigate to={'home'} replace />,
      },
      {
        path: '',
        element: <AppLayout />,
        children: [
          {
            path: 'home',
            element: <HomePage />,
          },
          {
            path: 'directory',
            element: <DirectoryPage />,
          },
          {
            path: 'notice-board',
            element: <h1 className="text-2xl">App Notice Board Content</h1>,
          },
          {
            path: 'educational-hub',
            element: <h1 className="text-2xl">App Educational Hub Content</h1>,
          },
          {
            path: 'post-creator/:type',
            element: <PostCreatorPage />,
          },
          {
            path: 'profile',
            element: <ProfilePage />,
          },
          {
            path: 'dashboard',
            element: (
              <h1 className="text-2xl mx-auto mt-16">My Dashboard Page</h1>
            ),
          },
          {
            path: 'my-posts',
            element: <h1 className="text-2xl mx-auto mt-16">My Posts Page</h1>,
          },
          {
            path: 'saved-items',
            element: (
              <h1 className="text-2xl mx-auto mt-16">Your Saved Items Page</h1>
            ),
          },

          {
            path: 'quick-action',
            element: (
              <h1 className="text-2xl mx-auto mt-16">Quick Action Page</h1>
            ),
          },
          {
            path: 'settings',
            element: <h1 className="text-2xl mx-auto mt-16">Settings Page</h1>,
          },
          {
            path: 'get-help',
            element: <h1 className="text-2xl mx-auto mt-16">Get Help Page</h1>,
          },
        ],
      },
    ],
  },
];

const router = createBrowserRouter(routes);

export default router;
