import type { Author } from './entities-type';
import type { ResourceType } from './resource-type';

export type Report = {
   _id: string;
   resourceId: string;
   resourceType: ResourceType;
   user: Author;
   reason?: string;
   createdAt: Date;
};
