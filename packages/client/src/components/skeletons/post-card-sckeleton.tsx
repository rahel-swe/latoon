const PostCardSkeleton = ({ length = 6 }: { length?: number }) => {
  return (
    <main className="flex-1 p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length }).map((_, i) => (
          <div className="h-60 bg-secondary animate-pulse rounded-md" key={i} />
        ))}
      </div>
    </main>
  );
};

export default PostCardSkeleton;
