export const commentsKeys = {
   all: ['comments'] as const,

   posts: () => [...commentsKeys.all, 'post'] as const,

   list: (postId: string) => [...commentsKeys.posts(), 'list', postId] as const,

   replies: (parentId: string) =>
      [...commentsKeys.all, 'replies', parentId] as const,

   summary: (postId: string, parentId?: string) =>
      [...commentsKeys.posts(), 'summary', postId, parentId ?? null] as const,

   mutation: (action: 'create' | 'update' | 'delete') =>
      [...commentsKeys.all, 'mutation', action] as const,
};
