import type { PostFormType } from "@contracts/shared/types/post-type";
import { PostModel } from "../models/post-model";
import { UserModel } from "../models/user-model";

export const postRepository = {
  async createPost(data: PostFormType, authorId: string) {
    new UserModel();

    return PostModel.create({
      ...data,
      author: authorId,
    });
  },

  async getPosts(
    filter: Record<string, any>,
    projection: Record<string, any>,
    sort: Record<string, any>,
    limit: number,
  ) {
    return PostModel.find(filter, projection)
      .sort(sort)
      .limit(limit + 1)
      .populate("author", "name image")
      .lean();
  },

  async findPostById(id: string) {
    return PostModel.findById(id).populate("author", "name image").lean();
  },

  async updatePost(
    id: string,
    { event, content, location, media, status, type }: PostFormType,
  ) {
    return PostModel.findByIdAndUpdate(
      id,
      event
        ? {
            event,
            content,
            location,
            media,
            type,
            status,
          }
        : {
            event,
            content,
            location,
            media,
            $unset: {
              type: "",
              status: "",
            },
          },
      {
        returnDocument: "after",
        runValidators: true,
      },
    ).lean();
  },

  async deletePost(id: string) {
    return PostModel.findByIdAndDelete(id);
  },
};
