import apiClient from "@/src/lib/api-client";
import {
  Post,
  PostFormType,
  EventType,
} from "@contracts/shared/types/post-types";

type GetPostsParams = {
  cursor?: unknown;
  search?: string;
  type?: EventType;
};

export const getPosts = (params: GetPostsParams = {}) =>
  apiClient.get("/api/posts", {
    params,
  });

export const getPostById = async (
  id: string,
): Promise<{ success: boolean; data: Post }> => {
  const res = await apiClient.get(`/api/posts/${id}`);
  return res.data;
};

export const createPost = async (data: PostFormType) => {
  const res = await apiClient.post("/api/posts", data).then((res) => res.data);
  return res.data;
};

export const updatePost = async ({ id, ...data }: { id: string }) => {
  const res = await apiClient
    .put(`/api/posts/${id}`, data)
    .then((res) => res.data);
  return res.data;
};

export const deletePost = async (id: string) => {
  const res = await apiClient
    .delete(`/api/posts/${id}`)
    .then((res) => res.data);
  return res.data;
};
