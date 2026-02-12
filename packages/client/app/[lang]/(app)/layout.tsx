import { AppHeader } from '@/components/app-header';
import { AppSidebar } from '@/components/app-sidebar';
import AppTabs from '@/components/app-tabs';
import PostsCardsSkeleton from '@/components/skeletons/posts-cards-sckeleton';
import { Suspense } from 'react';
import { LanguageParamsType } from '../layout';
import { getDirection } from '@/lib/direction';
import { cn } from '@latoon/ui/lib/utils';

export default async function AppLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: LanguageParamsType;
}) {
  const { lang } = await params;
  const { direction } = getDirection(lang);

  return (
    <div className="flex flex-col">
      <AppHeader />
      <AppTabs />
      <div className="flex relative overflow-x-clip">
        <AppSidebar />
        <main
          className={cn(
            `flex-1 w-full ${direction === 'ltr' ? 'sm:border-l' : 'sm:border-r'}`,
          )}
        >
          <Suspense fallback={<PostsCardsSkeleton />}>{children}</Suspense>
        </main>
      </div>
    </div>
  );
}
