'use client';

import NuqsProvider from './nuqs-provider';
import QueryProvider from './query-provider';
import { ThemeProvider } from './theme-provider';

export default function Providers({ children }: { children: React.ReactNode }) {
  // query > theme > nuqs > auth
  return (
    <NuqsProvider>
      <QueryProvider>
        <ThemeProvider>{children}</ThemeProvider>;
      </QueryProvider>
    </NuqsProvider>
  );
}
