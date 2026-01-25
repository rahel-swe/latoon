import mongoose, { Schema, Types } from 'mongoose';
import { type Post } from 'contracts';
import { required } from 'zod/mini';

const PostSchema = new Schema(
  {
    type: {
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
    },

    content: {
      type: String,
      trim: true,
    },

    category: {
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
        key: { type: String },
        url: { type: String },
        type: {
          type: String,
          enum: ['image', 'video', 'audio', 'document', 'unknown'],
        },
        status: {
          type: String,
          enum: ['preview', 'uploading', 'uploaded', 'failed'],
        },
      },
    ],

    reward: {
      type: Number,
      min: 0,
    },
    commentsCount: { type: Number, default: 0 },
    likesCount: { type: Number, default: 0 },
    savesCount: { type: Number, default: 0 },
    sharesCount: { type: Number, default: 0 },

    author: {
      type: Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },

    location: {
      latitude: {
        type: Number,
        required: false,
        min: -90,
        max: 90,
      },
      longitude: {
        type: Number,
        required: false,
        min: -180,
        max: 180,
      },
    },

    status: {
      type: String,
      enum: ['open', 'resolved', 'active'],
      index: true,
    },
  },
  { timestamps: true },
);

PostSchema.index({ content: 'text', category: 'text', type: 'text' });

export const PostModel = mongoose.model('Post', PostSchema);
