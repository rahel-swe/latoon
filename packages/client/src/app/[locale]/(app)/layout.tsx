import { AppHeader } from '@/src/components/app-header';
import AppSidebar from '@/src/components/app-sidebar';
import AppTabs from '@/src/components/app-tabs';
import PostsCardsSkeleton from '@/src/components/skeletons/posts-cards-sckeleton';
import { Suspense, use } from 'react';
import { cn } from '@latoon/ui/lib/utils';
import { setRequestLocale } from 'next-intl/server';
import { Locale, LocaleParams } from '@/src/types/locale-type';

export default function AppLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: LocaleParams;
}) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);

  return (
    <div className="flex flex-col">
      <AppHeader />
      <AppTabs />
      <div className="flex relative overflow-x-clip">
        <AppSidebar />
        <main className={cn(`flex-1 w-full sm:border-s`)}>
          <Suspense fallback={<PostsCardsSkeleton />}>{children}</Suspense>
        </main>
      </div>
    </div>
  );
}
