import type { PostFormType } from '@contracts/shared/types/post-type';
import { PostModel } from '../models/post-model';
import { UserModel } from '../models/user-model';
import { buildMongoUpdate } from '../utils/mongo/build-mongo-update';
import { normalizePostInput } from '../utils/normalize-post-payload';

export const postsRepository = {
   async createPost(data: PostFormType, authorId: string) {
      new UserModel();

      const normalized = normalizePostInput(data);

      return PostModel.create({
         ...normalized,
         author: authorId,
      });
   },

   async getPosts(
      filter: Record<string, any>,
      projection: Record<string, any>,
      sort: Record<string, any>,
      limit: number
   ) {
      return PostModel.find(filter, projection)
         .sort(sort)
         .limit(limit + 1)
         .populate('author', 'name image')
         .lean();
   },

   async findPostById(id: string) {
      return PostModel.findById(id).populate('author', 'name image _id').lean();
   },

   async updatePost(id: string, data: Partial<PostFormType>) {
      const { $set, $unset } = buildMongoUpdate(data);

      $set.verified = false;

      if (data.event === false) {
         delete $set.type;
         delete $set.status;

         $unset.type = 1;
         $unset.status = 1;
      }

      const update = {
         ...(Object.keys($set).length && { $set }),
         ...(Object.keys($unset).length && { $unset }),
      };

      return PostModel.findByIdAndUpdate(id, update, {
         returnDocument: 'after',
         runValidators: true,
      }).lean();
   },

   async deletePost(id: string) {
      return PostModel.findByIdAndDelete(id);
   },
};
