import apiClient from "@/src/lib/api-client";
import { Post, PostFormType } from "@contracts/shared/types/post-types";
import { DateRange } from "@contracts/shared/types/entities-type";

export const getPosts = (params: { cursor?: unknown; search?: string } = {}) =>
  apiClient.get("/api/posts", {
    params,
  });

export const getEvents = (
  params: {
    cursor?: unknown;
    search?: string;
    dateRange?: DateRange;
  } = {},
) =>
  apiClient.get("/api/posts/events", {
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
  const res = await apiClient.put(`/api/posts/${id}`, data);
  return res.data;
};

export const deletePost = async (id: string) => {
  const res = await apiClient.delete(`/api/posts/${id}`);
  return res.data;
};
