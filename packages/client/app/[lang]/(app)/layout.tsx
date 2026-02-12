import { AppHeader } from '@/components/app-header';
import { AppSidebar } from '@/components/app-sidebar';
import AppTabs from '@/components/app-tabs';
import PostsCardsSkeleton from '@/components/skeletons/posts-cards-sckeleton';
import { Suspense } from 'react';
import { LanguageParamsType } from '../layout';
import { cn } from '@latoon/ui/lib/utils';

export default async function AppLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: LanguageParamsType;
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
