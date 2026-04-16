import type { Metadata } from 'next';
import './app.css';
import '@latoon/ui/globals.css';
import { Inter, Vazirmatn } from 'next/font/google';

export const eng = Inter({
   subsets: ['latin'],
   weight: ['400', '500', '600', '700'],
   variable: '--font-eng',
   preload: false,
});

export const arb = Vazirmatn({
   subsets: ['arabic'],
   weight: ['400', '500', '600', '700'],
   variable: '--font-arb',
   preload: false,
});

// optional: a default fallback
export const sans = Inter({
   subsets: ['latin'],
   weight: ['400'],
   variable: '--font-sans',
   preload: false,
});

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
   return children;
}
