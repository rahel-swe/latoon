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
import ProfilePage from './pages/profile-page';
import HomePage from './pages/home-page';
import PostCreatorPage from './pages/post-creator-page';
import DirectoryPage from './pages/directory-page';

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
            path: 'post-composer/:type',
            element: <PostCreatorPage />,
          },
          {
            path: 'profile',
            element: <ProfilePage />,
          },
        ],
      },
    ],
  },
];

const router = createBrowserRouter(routes);

export default router;
