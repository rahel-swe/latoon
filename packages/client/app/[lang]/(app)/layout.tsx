import { AppHeader } from '@/components/app-header';
import { AppSidebar } from '@/components/app-sidebar';
import AppTabs from '@/components/app-tabs';
import PostsCardsSkeleton from '@/components/skeletons/posts-cards-sckeleton';
import { Suspense } from 'react';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col">
      <AppHeader />
      <AppTabs />
      <div className="flex relative overflow-x-clip">
        <AppSidebar />
        <main className="flex-1 w-full sm:border-l">
          <Suspense fallback={<PostsCardsSkeleton />}>{children}</Suspense>
        </main>
      </div>
    </div>
  );
}
