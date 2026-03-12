import { Types } from "mongoose";
import { CommentModel } from "../models/comment-model";

export const CommentRepository = {
  async create(payload: {
    postId: Types.ObjectId;
    parentId?: Types.ObjectId;
    author: Types.ObjectId;
    content: string;
  }) {
    const comment = await CommentModel.create(payload);
    return comment;
  },

  async findById(id: string) {
    return CommentModel.findById(id).lean();
  },

  async findByPost(
    postId: string,
    options: {
      page: number;
      limit: number;
      sort: "asc" | "desc";
    },
  ) {
    const { page, limit, sort } = options;

    const skip = (page - 1) * limit;

    const query = {
      postId,
      parentId: null,
    };

    const [comments, total] = await Promise.all([
      CommentModel.find(query)
        .sort({ createdAt: sort === "asc" ? 1 : -1 })
        .skip(skip)
        .limit(limit)
        .populate("author", "username avatar")
        .lean(),

      CommentModel.countDocuments(query),
    ]);

    return {
      comments,
      total,
      page,
      pages: Math.ceil(total / limit),
    };
  },

  async findReplies(parentId: string) {
    return CommentModel.find({ parentId })
      .sort({ createdAt: 1 })
      .populate("author", "username avatar")
      .lean();
  },

  async updateContent(id: string, content: string) {
    return CommentModel.findByIdAndUpdate(
      id,
      { content },
      { new: true },
    ).lean();
  },

  async delete(id: string) {
    return CommentModel.findByIdAndDelete(id).lean();
  },

  async deleteReplies(parentId: string) {
    return CommentModel.deleteMany({ parentId });
  },
};
