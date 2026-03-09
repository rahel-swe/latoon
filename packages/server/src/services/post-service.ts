import type {
  EventType,
  PostFormType,
  PostStatus,
} from "@contracts/shared/types/post-types";
import { PostModel } from "../models/post-model";
import { postRepository } from "../repositories/post-repository";
import { endOfToday, startOfToday, subDays } from "date-fns";
import type { DateRange } from "@contracts/shared/types/entities-type";
import type { PostFilterQuery } from "../controllers/post-controller";

export const postService = {
  async createPost(data: PostFormType, authorId: string) {
    return postRepository.createPost(data, authorId);
  },

  async getPosts(data: PostFilterQuery) {
    const { type, author, search, cursor, limit = 9 } = data;

    const filter: Record<string, any> = {
      ...(type && { type }),
      ...(author && { author }),
    };

    let projection: Record<string, any> = {};
    let sort: Record<string, any> = { createdAt: -1 };

    if (search) {
      const searchStr = String(search).trim();

      if (searchStr.length < 7) {
        // Regex search → no textScore
        filter.content = { $regex: searchStr, $options: "i" };
      } else {
        // Full-text search → include textScore
        filter.$text = { $search: searchStr };
        projection = { score: { $meta: "textScore" } };
        sort = { score: { $meta: "textScore" }, createdAt: -1 };
      }
    }

    if (cursor) filter.createdAt = { $lt: new Date(cursor as string) };
    const posts = await postRepository.getPosts(
      filter,
      projection,
      sort,
      limit,
    );

    const nextCursor =
      posts.length > 0
        ? posts[posts.length - 1]?.createdAt.toISOString()
        : null;

    return {
      posts,
      nextCursor,
    };
  },

  async getEvents(data: PostFilterQuery) {
    const { author, status, search, cursor, limit = 9, dateRange } = data;

    const filter: Record<string, any> = { event: true };

    if (author) filter.author = author;
    if (status) filter.status = status;

    if (search) {
      const searchStr = String(search).trim();

      if (searchStr.length < 7) {
        filter.content = { $regex: searchStr, $options: "i" };
      } else {
        filter.$text = { $search: searchStr };
      }
    }

    if (dateRange === "today")
      filter.createdAt = { $gte: startOfToday(), $lte: endOfToday() };
    //
    else if (dateRange === "yesterday")
      filter.createdAt = {
        $gte: subDays(startOfToday(), 1),
        $lte: subDays(endOfToday(), 1),
      };
    //
    else if (dateRange === "last7days")
      filter.createdAt = { $gte: subDays(new Date(), 7) };
    //
    else if (dateRange === "last30days")
      filter.createdAt = { $gte: subDays(new Date(), 30) };

    if (cursor) {
      filter.createdAt = {
        ...(filter.createdAt || {}),
        $lt: new Date(cursor),
      };
    }

    const sort = search
      ? { score: { $meta: "textScore" }, createdAt: -1 }
      : { createdAt: -1 };

    const projection = search ? { score: { $meta: "textScore" } } : {};

    const events = await postRepository.getPosts(filter, {}, sort, limit);

    const hasNextPage = events.length > limit;

    const eventsData = hasNextPage ? events.slice(0, limit) : events;

    const nextCursor = hasNextPage
      ? events[events.length - 1]?.createdAt.toISOString()
      : null;

    return {
      eventsData,
      nextCursor,
      hasNextPage,
    };
  },

  async findPostById(id: string) {
    return postRepository.findPostById(id);
  },

  async updatePost(id: string, data: PostFormType) {
    return postRepository.updatePost(id, data);
  },

  async deletePost(id: string) {
    return PostModel.findByIdAndDelete(id);
  },
};
