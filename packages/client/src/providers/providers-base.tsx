import { NextIntlClientProvider } from 'next-intl';
import NuqsProvider from './nuqs-provider';
import QueryProvider from './query-provider';
import { ThemeProvider } from './theme-provider';

export default function Providers({ children }: { children: React.ReactNode }) {
  // query > theme > nuqs > auth
  return (
    <ThemeProvider>
      <NextIntlClientProvider>
        <NuqsProvider>
          <QueryProvider>{children}</QueryProvider>
        </NuqsProvider>
      </NextIntlClientProvider>
    </ThemeProvider>
  );
}
