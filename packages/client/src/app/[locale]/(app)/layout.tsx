import { AppHeader } from '@/src/components/app-header';
import { AppSidebar } from '@/src/components/app-sidebar';
import AppTabs from '@/src/components/app-tabs';
import PostsCardsSkeleton from '@/src/components/skeletons/posts-cards-sckeleton';
import { Suspense } from 'react';
import { LocaleParamsType } from '../layout';
import { cn } from '@latoon/ui/lib/utils';

export default async function AppLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: LocaleParamsType;
}) {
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
