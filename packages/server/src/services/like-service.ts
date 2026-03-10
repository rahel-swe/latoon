import { LikeModel } from "../models/like-model";

export const likeService = {
  async likePost(user: string, postId: string) {
    return LikeModel.findOneAndUpdate(
      { user, postId },
      { $set: { user, postId } },
      { upsert: true, returnDocument: "after" },
    );
  },

  async unlikePost(userId: string, postId: string) {
    return LikeModel.findOneAndDelete({ user: userId, postId }).lean();
  },

  async deletePostLikes(postId: string) {
    return LikeModel.deleteMany({ postId }).lean();
  },

  async getPostLikes(postId: string) {
    return LikeModel.find({ postId }).populate("user", "name image").lean();
  },

  async countPostLikes(postId: string) {
    return LikeModel.countDocuments({ postId });
  },
};
