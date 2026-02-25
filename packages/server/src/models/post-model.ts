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

    saves: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    shares: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    comments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Comment' }],

    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },

    location: {
      latitude: {
        type: Number,
      },
      longitude: {
        type: Number,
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
