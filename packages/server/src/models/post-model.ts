import {
   eventStatusEnum,
   eventTypeEnum,
} from '@contracts/shared/schemas/post-fields-schema';
import mongoose, { Schema } from 'mongoose';
import { fileSchema } from './model-entities';

const PostSchema = new Schema(
   {
      event: {
         type: Boolean,
         default: false,
      },
      type: {
         type: String,
         required: false,
         enum: eventTypeEnum,
      },
      content: {
         type: String,
         trim: true,
      },
      media: [fileSchema],
      author: {
         type: mongoose.Schema.Types.ObjectId,
         ref: 'User',
         required: true,
         index: true,
      },
      location: {
         latitude: Number,
         longitude: Number,
      },
      status: {
         type: String,
         enum: eventStatusEnum,
         index: true,
         required: false,
      },
      verified: {
         type: Boolean,
         default: false,
      },
      startDate: {
         type: Date,
         default: Date.now(),
      },
      endDate: {
         type: Date,
      },
   },
   { timestamps: true }
);

PostSchema.index({ content: 'text', type: 'text' });

export const PostModel = mongoose.model('Post', PostSchema);
