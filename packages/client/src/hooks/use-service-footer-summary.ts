import { ResourceType } from '@contracts/shared/types/resource-type';
import { useSavesSummaryQuery } from '../queries/saves-query';
import { useSharesSummaryQuery } from '../queries/shares-query';

export type ResourceParams = { resourceId: string; resourceType: ResourceType };

type UseServiceFooterSummaryQueryParams = {
   resourceId: string;
   resourceType: ResourceType;
};

export const useServiceFooterSummaryQuery = (
   resourceParams: UseServiceFooterSummaryQueryParams
) => {
   const { isPending: savesSummaryPending, data: savesSummaryResponse } =
      useSavesSummaryQuery(resourceParams);
   const { isPending: sharesSummaryPending, data: sharesSummaryResponse } =
      useSharesSummaryQuery(resourceParams);

   return {
      isPending: savesSummaryPending || sharesSummaryPending,
      savesSummary: savesSummaryResponse,
      sharesSummary: sharesSummaryResponse,
   };
};
