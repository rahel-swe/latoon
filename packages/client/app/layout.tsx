import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './app.css';
import '@latoon/ui/globals.css';
import { Toaster } from '@latoon/ui/components/sonner';
import Providers from '@/providers/providers-base';
import { DirectionProvider } from '@latoon/ui/components/direction';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  preload: false,
});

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
    <html
      lang="en"
      dir="rtl"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
        <Toaster />
      </body>
    </html>
  );
}
