import { authClient } from "../lib/auth-client";
import { useCommentsEngageQuery } from "../queries/comments-query";
import {
  useLikesEngageQuery,
  useResourceLikesQuery,
} from "../queries/likes-query";
import { usePostSavesQuery } from "../queries/saves-query";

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
  const { data: likesEngageData, isPending: likesEngagePending } =
    useLikesEngageQuery(resourceParams);
  const { data: saveResponse, isPending: savesPending } =
    usePostSavesQuery(resourceParams);
  const { isPending: commentsEngagePending, data: commentsEngageData } =
    useCommentsEngageQuery(postId);

  const { data: userData, isPending: userDataPending } =
    authClient.useSession();
  return {
    isPending:
      likesPending ||
      savesPending ||
      userDataPending ||
      likesEngagePending ||
      commentsEngagePending,
    userData,
    likesEngage: likesEngageData,
    commentsEngage: commentsEngageData?.data,
    likesData: likesResponse?.data,
    savesData: saveResponse?.data,
    likesFetching,
  };
};
