import { Types } from "mongoose";
import { CommentRepository } from "../repositories/comments-repository";

export const CommentService = {
  async createComment(payload: {
    postId: string;
    parentId?: string;
    author: string;
    content: string;
  }) {
    const comment = await CommentRepository.create({
      postId: new Types.ObjectId(payload.postId),
      parentId: payload.parentId
        ? new Types.ObjectId(payload.parentId)
        : undefined,
      author: new Types.ObjectId(payload.author),
      content: payload.content,
    });

    return comment;
  },

  async getPostComments(postId: string, query: any) {
    const page = Number(query.page) || 1;
    const limit = Math.min(Number(query.limit) || 10, 50);
    const sort = query.sort === "asc" ? "asc" : "desc";

    const result = await CommentRepository.findByPost(postId, {
      page,
      limit,
      sort,
    });

    return result;
  },

  async getReplies(parentId: string) {
    return CommentRepository.findReplies(parentId);
  },

  async updateComment(id: string, userId: string, content: string) {
    const comment = await CommentRepository.findById(id);

    if (!comment) {
      throw new Error("Comment not found");
    }

    if (comment.author.toString() !== userId) {
      throw new Error("Not allowed to edit this comment");
    }

    return CommentRepository.updateContent(id, content);
  },

  async deleteComment(id: string, userId: string) {
    const comment = await CommentRepository.findById(id);

    if (!comment) {
      throw new Error("Comment not found");
    }

    if (comment.author.toString() !== userId) {
      throw new Error("Not allowed to delete this comment");
    }

    await CommentRepository.deleteReplies(id);

    return CommentRepository.delete(id);
  },
};
