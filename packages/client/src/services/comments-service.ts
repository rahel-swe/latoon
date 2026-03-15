import apiClient from "@/src/lib/api-client";
import { CommentFormType } from "@contracts/shared/types/post-type";
import { CommentResponse } from "../queries/comments-query";

export const getComments = (
  params: { cursor?: unknown } = {},
  postId: string,
) =>
  apiClient.get(`/api/comments/${postId}`, {
    params,
  });

export const getReplies = (
  params: {
    cursor?: unknown;
  } = {},
  parentId: string,
) =>
  apiClient.get(`/api/comments/${parentId}`, {
    params,
  });

export const createComment = async (data: CommentFormType) => {
  const res = await apiClient.post<CommentResponse>(`/api/comments`, data);
  return res.data;
};

export const updateComment = async ({ id, ...data }: { id: string }) => {
  const res = await apiClient.put(`/api/comments/${id}`, data);
  return res.data;
};

export const deleteComment = async (id: string) => {
  const res = await apiClient.delete(`/api/comments/${id}`);
  return res.data;
};
