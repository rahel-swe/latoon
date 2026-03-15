import { authClient } from "../lib/auth-client";
import { useResourceLikesQuery } from "../queries/likes-query";
import { usePostSavesQuery } from "../queries/saves-query";

export const usePostFooterQuery = (params: {
  resourceId: string;
  resourceType: "post" | "comment";
}) => {
  const {
    data: likesResponse,
    isPending: likesPending,
    isFetching: likesFetching,
  } = useResourceLikesQuery(params);
  const { data: saveResponse, isPending: savesPending } =
    usePostSavesQuery(params);

  const { data: userData, isPending: userDataPending } =
    authClient.useSession();
  return {
    isPending: likesPending || savesPending || userDataPending,
    userData,
    likesData: likesResponse?.data,
    savesData: saveResponse?.data,
    likesFetching,
  };
};
