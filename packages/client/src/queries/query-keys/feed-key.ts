export const feedKeys = {
   all: ['feed'] as const,

   list: (query: {
      search?: string;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      dateRange?: any;
      type?: 'post' | 'event';
   }) => [...feedKeys.all, 'list', query] as const,

   detail: (id: string) => [...feedKeys.all, 'detail', id] as const,

   mutation: (action: 'create' | 'update' | 'delete') =>
      [...feedKeys.all, 'mutation', action] as const,
};
