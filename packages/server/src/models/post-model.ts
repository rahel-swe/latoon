import mongoose, { Schema } from 'mongoose';

const PostSchema = new Schema(
  {
    type: {
      type: String,
      enum: [
        'traffic',
        'announcement',
        'news',
        'event',
        'service_update',
        'safety_notice',
        'question',
        'offer_help',
        'market',
        'community_report',
        'info',
      ],
      required: true,
    },

    content: {
      type: String,
      trim: true,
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

    commentsCount: { type: Number, default: 0 },
    likesCount: { type: Number, default: 0 },
    savesCount: { type: Number, default: 0 },
    sharesCount: { type: Number, default: 0 },

    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },

    location: {
      latitude: {
        type: Number,
        min: -90,
        max: 90,
      },
      longitude: {
        type: Number,
        min: -180,
        max: 180,
      },
    },

    status: {
      type: String,
      enum: ['active', 'resolved', 'archived'],
      index: true,
      required: true,
    },
  },
  { timestamps: true },
);

PostSchema.index({ content: 'text', type: 'text' });

export const PostModel = mongoose.model('Post', PostSchema);
