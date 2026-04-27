import type { PostFormType } from '@contracts/shared/types/post-type';
import { getRequestContext } from '../context/request-context';
import type { PostFilterQuery } from '../controllers/posts-controller';
import { AppError } from '../errors/app-error';
import { BadRequestError } from '../errors/bad-request-error';
import { ForbiddenError } from '../errors/forbidden-error';
import { NotFoundError } from '../errors/not-found-error';
import { commentsRepository } from '../repositories/comments-repository';
import { postsRepository } from '../repositories/posts-repository';
import { buildDateRangeFilter } from '../utils/mongo/build-date-rage-filter';
import { buildListQuery } from '../utils/mongo/build-list-query';
import { getNextCursor } from '../utils/mongo/get-next-cursor';
import { likesService } from './likes-service';
import { savesService } from './saves-service';
import { sharesService } from './shares-service';

export const postsService = {
   async createPost(data: PostFormType) {
      const ctx = getRequestContext();

      if (!ctx.user?.id) throw new BadRequestError('User id is required');

      return postsRepository.createPost(data, ctx.user.id);
   },

   async getPosts(data: PostFilterQuery) {
      const { filter, projection, sort, limit } = buildListQuery(data, {
         baseFilter: {
            ...(data.type && { type: data.type }),
            ...(data.author && { author: data.author }),
         },
         regexFields: ['content'],
         useTextSearch: true,
      });

      const posts = await postsRepository.getPosts(
         filter,
         projection,
         sort,
         limit
      );

      return {
         posts,
         nextCursor: getNextCursor(posts),
      };
   },

   async getEvents(data: PostFilterQuery) {
      const { filter, limit, projection, sort } = buildListQuery(data, {
         baseFilter: {
            event: true,
            ...(data.author && { author: data.author }),
            ...(data.status && { status: data.status }),

            // 👇 dateRange handled here
            ...(data.dateRange && {
               createdAt: buildDateRangeFilter({
                  dateRange: data.dateRange,
               }),
            }),
         },
         regexFields: ['content'],
         useTextSearch: true,
      });

      const events = await postsRepository.getPosts(
         filter,
         projection,
         sort,
         limit
      );

      return {
         events,
         nextCursor: getNextCursor(events),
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
