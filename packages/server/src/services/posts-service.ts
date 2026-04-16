import type { PostFormType } from '@contracts/shared/types/post-type';
import { endOfToday, startOfToday, subDays } from 'date-fns';
import type { PostFilterQuery } from '../controllers/posts-controller';
import { postsRepository } from '../repositories/posts-repository';
import { getRequestContext } from '../context/request-context';
import { AppError } from '../errors/app-error';
import { NotFoundError } from '../errors/not-found-error';
import { ForbiddenError } from '../errors/forbidden-error';
import { BadRequestError } from '../errors/bad-request-error';
import { likesService } from './likes-service';
import { savesService } from './saves-service';
import { sharesService } from './shares-service';
import { commentsRepository } from '../repositories/comments-repository';

export const postsService = {
   async createPost(data: PostFormType) {
      const ctx = getRequestContext();

      if (!ctx.user?.id) throw new BadRequestError('User id is required');

      return postsRepository.createPost(data, ctx.user.id);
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
            filter.content = { $regex: searchStr, $options: 'i' };
         } else {
            filter.$text = { $search: searchStr };
            projection = { score: { $meta: 'textScore' } };
            sort = { score: { $meta: 'textScore' }, createdAt: -1 };
         }
      }

      if (cursor) {
         filter.createdAt = { $lt: new Date(cursor) };
      }

      const posts = await postsRepository.getPosts(
         filter,
         projection,
         sort,
         limit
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
            filter.content = { $regex: searchStr, $options: 'i' };
         } else {
            filter.$text = { $search: searchStr };
         }
      }

      if (dateRange === 'today') {
         filter.createdAt = { $gte: startOfToday(), $lte: endOfToday() };
      } else if (dateRange === 'yesterday') {
         filter.createdAt = {
            $gte: subDays(startOfToday(), 1),
            $lte: subDays(endOfToday(), 1),
         };
      } else if (dateRange === 'last7days') {
         filter.createdAt = { $gte: subDays(new Date(), 7) };
      } else if (dateRange === 'last30days') {
         filter.createdAt = { $gte: subDays(new Date(), 30) };
      }

      if (cursor) {
         filter.createdAt = {
            ...(filter.createdAt || {}),
            $lt: new Date(cursor),
         };
      }

      const sort = search
         ? { score: { $meta: 'textScore' }, createdAt: -1 }
         : { createdAt: -1 };

      const projection = search ? { score: { $meta: 'textScore' } } : {};

      const events = await postsRepository.getPosts(
         filter,
         projection,
         sort,
         limit + 1
      );

      const hasNextPage = events.length > limit;

      const eventsData = hasNextPage ? events.slice(0, limit) : events;

      const nextCursor = hasNextPage
         ? eventsData[eventsData.length - 1]?.createdAt.toISOString()
         : null;

      return {
         eventsData,
         nextCursor,
         hasNextPage,
      };
   },

   async findPostById(id: string) {
      const post = await postsRepository.findPostById(id);
      if (!post) throw new NotFoundError('Post not found');

      return post;
   },

   async updatePost(id: string, data: PostFormType) {
      const ctx = getRequestContext();

      const post = await postsRepository.findPostById(id);

      if (!post) throw new NotFoundError('Post not found');

      if (post.author._id.toString() !== ctx.user?.id)
         throw new ForbiddenError('You cannot update this post');

      return postsRepository.updatePost(id, data);
   },

   async deletePost(id: string) {
      const ctx = getRequestContext();

      const post = await postsRepository.findPostById(id);

      if (!post) throw new NotFoundError('Post not found');

      if (post.author._id.toString() !== ctx.user?.id)
         throw new ForbiddenError('You cannot delete this post');

      const deleted = await Promise.all([
         postsRepository.deletePost(id),
         likesService.deleteResourceLikes(id, 'post'),
         savesService.deleteResourceSaves(id, 'post'),
         sharesService.deleteResourceShares(id, 'post'),
         commentsRepository.deletePostComments(id),
      ]);

      if (!deleted) throw new AppError('Failed to delete post', 500);
   },
};
