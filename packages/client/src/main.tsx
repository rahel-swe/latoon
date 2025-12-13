import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { ThemeProvider } from './context/theme-provider.tsx';
import { Toaster } from 'sonner';
import { RouterProvider } from 'react-router-dom';
import router from './router.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <>
        <RouterProvider router={router} />
        <Toaster theme="system" />
      </>
    </ThemeProvider>
  </StrictMode>
);
