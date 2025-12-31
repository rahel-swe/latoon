import mongoose, { Schema, Types } from 'mongoose';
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

    content: {
      type: String,
      trim: true,
    },

    postCategory: {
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

    media: [
      {
        key: { type: String, required: true },
        url: { type: String, required: true },
        type: {
          type: String,
          enum: ['image', 'video', 'audio', 'document', 'unknown'],
          required: true,
        },
        status: {
          type: String,
          enum: ['preview', 'uploading', 'uploaded', 'failed'],
        },
      },
    ],

    compensation: {
      type: Number,
      min: 0,
    },
    commentsCount: { type: Number, default: 0 },
    likesCount: { type: Number, default: 0 },
    savesCount: { type: Number, default: 0 },
    sharesCount: { type: Number, default: 0 },

    createdBy: {
      type: Types.ObjectId,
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
PostSchema.index({ content: 'text' });

export const PostModel = mongoose.model<Post>('Post', PostSchema);
