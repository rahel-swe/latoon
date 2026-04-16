import PostCardSkeleton from './post-card-skeleton';

export function AppSkeleton() {
   return (
      <div className="flex max-h-dvh h-full overflow-hidden">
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
