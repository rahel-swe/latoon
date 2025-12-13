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
        element: <AppLayout />,
      },
    ],
  },
];

const router = createBrowserRouter(routes);

export default router;
