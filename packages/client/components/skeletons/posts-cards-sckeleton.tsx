const PostsCardsSkeleton = ({ length = 6 }: { length?: number }) => {
  return (
    <main className="flex-1 p-3 max-h-[calc(100vh-15.7rem)] sm:max-h-[calc(100vh-12.5rem)] h-full overflow-hidden rounded-md">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[calc(100vh-13rem)] h-full overflow-hidden rounded-md">
        {Array.from({ length }).map((_, i) => (
          <div className="h-60 bg-secondary animate-pulse rounded-md" key={i} />
        ))}
      </div>
    </main>
  );
};

export default PostsCardsSkeleton;
