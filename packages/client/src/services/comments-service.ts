import apiClient from '@/src/lib/api-client';
import type { CommentFormType } from '@contracts/shared/types/comment-type';
import {
   CommentSummaryResponse as CommentSummaryResponse,
   CommentResponse,
} from '../types/comment-entities';

export const getComments = (
   params: { cursor?: unknown } = {},
   postId: string
) =>
   apiClient.get(`/api/comments/${postId}`, {
      params,
   });

export const getCommentsSummary = async (postId: string, parentId?: string) => {
   const res = await apiClient.get<CommentSummaryResponse>(
      `/api/comments/${postId}/summary`,
      {
         params: { parentId: parentId ?? null },
      }
   );

   return res.data;
};

export const getCommentsReplies = (
   params: {
      cursor?: unknown;
   } = {},
   parentId: string
) =>
   apiClient.get(`/api/comments/${parentId}`, {
      params,
   });

export const createComment = async (data: CommentFormType) => {
   const res = await apiClient.post<CommentResponse>(`/api/comments`, data);
   return res.data;
};

export const updateComment = async ({
   id,
   content,
}: {
   id: string;
   postId: string;
   parentId?: string;
   content: CommentFormType['content'];
}) => {
   const res = await apiClient.put(`/api/comments/${id}`, { content });
   return res.data;
};

export const deleteComment = async (id: string) => {
   const res = await apiClient.delete(`/api/comments/${id}`);
   return res.data;
};
