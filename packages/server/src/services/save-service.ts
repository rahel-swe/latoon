import { SaveModel } from '../models/save-model';

export const saveService = {
  async savePost(user: string, postId: string) {
    return SaveModel.findOneAndUpdate(
      { user, postId },
      { $set: { user, postId } },
      { upsert: true, returnDocument: 'after' },
    );
  },

  async unsavePost(userId: string, postId: string) {
    return SaveModel.findOneAndDelete({ user: userId, postId });
  },

  async deletePostSaves(postId: string) {
    return SaveModel.deleteMany({ postId });
  },

  async getPostSaves(postId: string) {
    return SaveModel.find({ postId }).populate('user', 'name image').lean();
  },

  async countPostSaves(postId: string) {
    return SaveModel.countDocuments({ postId });
  },
};
