import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import './app.css';
import '@latoon/ui/globals.css';

export const metadata: Metadata = {
  title: 'Latoon Social App',
  description:
    "Latoon social app will help with people to be awareness what is heppening around him and find what they lost and learn what they don't know",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html data-scroll-behavior="smooth">
      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
