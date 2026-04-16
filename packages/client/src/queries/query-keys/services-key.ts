export const serviceKeys = {
   all: ['services'] as const,

   list: (query: {
      search?: string;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      dateRange?: any;
      category?: string;
   }) => [...serviceKeys.all, 'list', query] as const,

   detail: (id: string) => [...serviceKeys.all, 'detail', id] as const,

   mutation: (action: 'create' | 'update' | 'delete') =>
      [...serviceKeys.all, 'mutation', action] as const,
};
