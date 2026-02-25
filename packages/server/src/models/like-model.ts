// models/like-model.ts
import { Schema, model } from 'mongoose';

const likeSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    postId: { type: Schema.Types.ObjectId, ref: 'Post', required: true },
  },
  { timestamps: true },
);

likeSchema.index({ user: 1, postId: 1 }, { unique: true }); // prevent duplicate likes

export const LikeModel = model('Like', likeSchema);
