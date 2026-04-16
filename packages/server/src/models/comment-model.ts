import mongoose, { Schema, model } from 'mongoose';

const commentSchema = new Schema(
   {
      postId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: 'Post',
         required: true,
      },
      parentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Comment' },
      author: {
         type: mongoose.Schema.Types.ObjectId,
         ref: 'User',
         required: true,
      },

      content: { type: String, required: true },
   },
   { timestamps: true }
);

commentSchema.index({ postId: 1 });
commentSchema.index({ parentId: 1 });

export const CommentModel = model('Comment', commentSchema);
