import { Schema, model } from 'mongoose';

const likeSchema = new Schema(
   {
      user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
      resourceId: { type: Schema.Types.ObjectId, required: true, index: true },
      resourceType: {
         type: String,
         enum: ['Post', 'Comment'],
         required: true,
         index: true,
      },
   },
   { timestamps: true }
);

likeSchema.index({ user: 1, resourceId: 1, resourceType: 1 }, { unique: true }); // prevent duplicate likes

likeSchema.index({ resourceId: 1, resourceType: 1 });

export const LikeModel = model('Like', likeSchema);
