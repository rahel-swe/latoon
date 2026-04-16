import { ResourceType } from '@contracts/shared/types/resource-type';

export const likesKeys = {
   all: ['likes'] as const,

   list: (resourceType: ResourceType, resourceId: string) =>
      [...likesKeys.all, 'list', resourceType, resourceId] as const,

   summary: (resourceType: ResourceType, resourceId: string) =>
      [...likesKeys.all, 'summary', resourceType, resourceId] as const,

   mutation: (resourceType: ResourceType, action: 'like' | 'unlike') =>
      [...likesKeys.all, 'mutation', resourceType, action] as const,
};
