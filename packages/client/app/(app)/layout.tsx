'use client';

import { AppHeader } from '@/components/app-header';
import { Suspense } from 'react';
import PostsCardsSkeleton from '@/components/skeletons/posts-cards-sckeleton';
import { authClient } from '@/lib/auth-client';
import { AppSkeleton } from '@/components/skeletons/app-skeleton';
import { AppSidebar } from '@/components/app-sidebar';
import { usePathname } from 'next/navigation';
import AppTabs from '@/components/app-tabs';
import { Plus } from 'lucide-react';
import CreateDrawer from '@/components/create-drawer';
import { Button } from '@latoon/ui/components/button';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { isPending, data } = authClient.useSession();
  const pathname = usePathname();

  if (isPending) return <AppSkeleton />;

  return (
    <div className="flex flex-col">
      <AppHeader user={data?.user} />
      <AppTabs pathname={pathname} />

      {data?.user && (
        <CreateDrawer
          triggerSlot={
            <Button
              size="icon-lg"
              className="fixed bottom-22 right-6 z-40 rounded-sm"
            >
              <Plus className="size-6" />
            </Button>
          }
        />
      )}

      <div className="flex relative overflow-x-clip">
        <AppSidebar />
        <main className="flex-1 w-full sm:border-l">
          <Suspense fallback={<PostsCardsSkeleton />}>{children}</Suspense>
        </main>
      </div>
    </div>
  );
}
