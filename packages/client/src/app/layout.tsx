import type { Metadata } from 'next';
import './app.css';
import '@latoon/ui/globals.css';
import Providers from '../providers/providers-base';

export const metadata: Metadata = {
  title: 'Latoon Social App',
  description:
    "Latoon social app will help with people to be awareness what is heppening around him and find what they lost and learn what they don't know",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning data-scroll-behavior="smooth">
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
