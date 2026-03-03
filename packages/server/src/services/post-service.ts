import type { PostFormType } from "@contracts/shared/types/post-types";
import { PostModel } from "../models/post-model";

export const postService = {
  async createPost(data: PostFormType, authorId: string) {
    return PostModel.create({
      ...data,
      author: authorId,
    });
  },

  async findPosts(
    filter: Record<string, any>,
    projection: Record<string, any>,
    sort: Record<string, any>,
    limit: number,
  ) {
    return PostModel.find(filter, projection)
      .sort(sort)
      .limit(limit)
      .populate("author", "name image");
  },

  async findPostById(id: string) {
    return PostModel.findById(id).populate("author", "name photo");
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
    );
  },

  async deletePost(id: string) {
    return PostModel.findByIdAndDelete(id);
  },
};
