import { useCommentsEngageQuery } from "../queries/comments-query";
import {
  useLikesEngageQuery,
  useResourceLikesQuery,
} from "../queries/likes-query";
import { useSavesEngageQuery } from "../queries/saves-query";

type UsePostFooterQueryParams = {
  resourceParams: { resourceId: string; resourceType: "post" | "comment" };
  postId: string;
};

export const usePostFooterQuery = ({
  resourceParams,
  postId,
}: UsePostFooterQueryParams) => {
  const {
    data: likesResponse,
    isPending: likesPending,
    isFetching: likesFetching,
  } = useResourceLikesQuery(resourceParams);
  const { data: likesEngageResponse, isPending: likesEngagePending } =
    useLikesEngageQuery(resourceParams);

  const { isPending: commentsEngagePending, data: commentsEngageData } =
    useCommentsEngageQuery(postId);
  const { isPending: savesEngagePending, data: savesEngageResponse } =
    useSavesEngageQuery(resourceParams);

  return {
    isPending:
      likesPending ||
      likesEngagePending ||
      savesEngagePending ||
      commentsEngagePending,
    likesEngage: likesEngageResponse,
    commentsEngage: commentsEngageData?.data,
    likesData: likesResponse?.data,
    savesEngage: savesEngageResponse,
    likesFetching,
  };
};
