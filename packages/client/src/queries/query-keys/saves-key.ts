import { ResourceType } from '@contracts/shared/types/resource-type';

export const savesKeys = {
   all: ['saves'] as const,
   summary: (resourceType: ResourceType, resourceId: string) =>
      [...savesKeys.all, 'summary', resourceType, resourceId] as const,
   mutation: (resourceType: ResourceType, action: 'save' | 'unsave') =>
      [...savesKeys.all, 'mutation', resourceType, action] as const,
};
