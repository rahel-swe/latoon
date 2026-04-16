import type { SortOrder } from '@contracts/shared/types/entities-type';
import type { CommentFormType } from '@contracts/shared/types/comment-type';
import { CommentModel } from '../models/comment-model';

export const commentsRepository = {
   async create(payload: CommentFormType, authorId: string) {
      const comment = await CommentModel.create({
         ...payload,
         author: authorId,
      });
      return comment;
   },

   async findById(id: string) {
      return CommentModel.findById(id).lean();
   },

   async findPostComments(
      filter: Record<string, any>,
      sort: Record<string, number>,
      limit: number
   ) {
      return CommentModel.find(filter)
         .sort(sort)
         .limit(limit)
         .populate('author', 'name image')
         .lean();
   },

   async countPostComments(postId: string, parentId: string | null) {
      return CommentModel.countDocuments({ postId, parentId });
   },

   async findHasUserCommented(
      postId: string,
      parentId: string | null,
      userId?: string
   ) {
      return CommentModel.exists({
         postId,
         parentId,
         author: userId,
      });
   },

   async findReplies(parentId: string) {
      return CommentModel.find({ parentId })
         .sort({ createdAt: 1 })
         .populate('author', 'name image')
         .lean();
   },

   async updateComment(id: string, data: { content: string }) {
      return CommentModel.findByIdAndUpdate(id, data, {
         returnDocument: 'after',
      }).lean();
   },

   async deleteOneComment(id: string) {
      return CommentModel.findByIdAndDelete(id).lean();
   },

   async deletePostComments(postId: string) {
      return CommentModel.deleteMany({ postId }).lean();
   },

   async deleteReplies(parentId: string) {
      return CommentModel.deleteMany({ parentId });
   },
};
