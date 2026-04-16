import { ResourceType } from '@contracts/shared/types/resource-type';

export const sharesKeys = {
   all: ['shares'] as const,
   summary: (resourceType: ResourceType, resourceId: string) =>
      [...sharesKeys.all, 'summary', resourceType, resourceId] as const,
   mutation: (resourceType: ResourceType, action: 'share') =>
      [...sharesKeys.all, 'mutation', resourceType, action] as const,
};
