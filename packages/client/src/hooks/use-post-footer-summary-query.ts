import { ResourceType } from '@contracts/shared/types/resource-type';
import { useCommentsSummaryQuery } from '../queries/comments-query';
import { useLikesSummaryQuery } from '../queries/likes-query';
import { useSavesSummaryQuery } from '../queries/saves-query';
import { useSharesSummaryQuery } from '../queries/shares-query';

export type ResourceParams = { resourceId: string; resourceType: ResourceType };

type UsePostFooterSummaryQueryParams = {
   resourceParams: ResourceParams;
   postId: string;
};

export const usePostFooterSummaryQuery = ({
   resourceParams,
   postId,
}: UsePostFooterSummaryQueryParams) => {
   const { data: likesSummaryResponse, isPending: likesSummaryPending } =
      useLikesSummaryQuery(resourceParams);

   const { isPending: commentsSummaryPending, data: commentsSummaryData } =
      useCommentsSummaryQuery(postId);
   const { isPending: savesSummaryPending, data: savesSummaryResponse } =
      useSavesSummaryQuery(resourceParams);
   const { isPending: sharesSummaryPending, data: sharesSummaryResponse } =
      useSharesSummaryQuery(resourceParams);

   return {
      isPending:
         likesSummaryPending ||
         savesSummaryPending ||
         sharesSummaryPending ||
         commentsSummaryPending,
      likesSummary: likesSummaryResponse,
      commentsSummary: commentsSummaryData?.data,
      savesSummary: savesSummaryResponse,
      sharesSummary: sharesSummaryResponse,
   };
};
