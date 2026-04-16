import type { Service } from '@contracts/shared/types/service-type';

export type ServicesFilterQueryType = {
   cursor?: unknown;
   search?: string;
};

export type InfiniteServicesQueryResponse = {
   success: boolean;
   data: Service[];
   pagination?: {
      nextCursor: string | null;
      hasNextPage: boolean;
      limit: number;
   };
};
