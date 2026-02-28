import { Schema, model } from 'mongoose';

const saveSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    postId: { type: Schema.Types.ObjectId, ref: 'Post', required: true },
  },
  { timestamps: true },
);

saveSchema.index({ user: 1, postId: 1 }, { unique: true }); // prevent duplicate saves

export const SaveModel = model('Save', saveSchema);
