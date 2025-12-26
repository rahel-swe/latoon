import mongoose, { Schema, Document, Types } from 'mongoose';
import { type Post } from 'shared';

const PostSchema = new Schema<Post>(
  {
    postType: {
      type: String,
      enum: [
        'lost',
        'found',
        'notice',
        'help_request',
        'help_offer',
        'emergency',
        'news',
      ],
      required: true,
      index: true,
    },

    headline: {
      type: String,
      trim: true,
      maxlength: 100,
    },

    content: {
      type: String,
      required: true,
      trim: true,
    },

    itemCategory: {
      type: String,
      enum: [
        'documents',
        'electronics',
        'money',
        'people',
        'animals',
        'vehicles',
        'other',
      ],
      required: true,
      index: true,
    },

    images: { type: [String] },
    videos: { type: [String] },

    compensation: {
      type: Number,
      min: 0,
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },

    locationUrl: {
      type: String,
    },

    postStatus: {
      type: String,
      enum: ['open', 'resolved', 'active', 'reported', 'removed'],
      default: 'active',
      index: true,
    },
  },
  { timestamps: true }
);

// Text index for search functionality
PostSchema.index({ headline: 'text', content: 'text' });

export const PostModel = mongoose.model<Post>('Post', PostSchema);
