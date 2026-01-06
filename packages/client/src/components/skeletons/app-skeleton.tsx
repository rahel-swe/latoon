import PostCardSkeleton from './post-card-sckeleton';

export function AppSkeleton() {
  return (
    <div className="flex h-screen">
      <aside className="hidden md:flex w-56 border-r border-border/70  flex-col">
        {/* Logo + App name */}
        <div className="flex items-center space-x-2 mb-4 px-4 pt-[0.99rem]">
          <div className="size-9.5 bg-muted rounded-md animate-pulse" />
          <div className="h-6 w-24 bg-muted rounded-md animate-pulse" />
        </div>

        <div className="border-t border-border/70  mb-4" />

        {/* Top 5 items */}
        <div className="space-y-3 p-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center space-x-2">
              <div className={`h-6 w-40 bg-muted rounded-md animate-pulse`} />
            </div>
          ))}
        </div>

        {/* Bottom 2 items */}
        <div className="mt-auto space-y-3 p-4">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center space-x-2">
              <div className="h-6 w-40 bg-muted rounded-md animate-pulse" />
            </div>
          ))}
        </div>
      </aside>

      {/* Main content skeleton */}
      <div className="flex-1 flex flex-col">
        {/* Header skeleton */}
        <header className="flex items-center justify-between p-4 border-b border-border/70">
          {/* Search bar */}
          <div className="h-8 w-1/6 bg-muted rounded-md animate-pulse" />

          {/* Icons + Avatar */}
          <div className="flex items-center space-x-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="size-8 bg-muted rounded-md animate-pulse"
              />
            ))}
            <div className="size-9.5 bg-muted rounded-md animate-pulse" />
          </div>
        </header>

        <PostCardSkeleton />
      </div>
    </div>
  );
}
