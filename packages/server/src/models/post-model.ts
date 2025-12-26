import mongoose, { Schema, Document, Types } from 'mongoose';

export type PostType =
  | 'lost'
  | 'found'
  | 'notice'
  | 'help_request'
  | 'help_offer'
  | 'emergency'
  | 'news';

export type PostStatus =
  | 'open'
  | 'resolved'
  | 'active'
  | 'reported'
  | 'removed';

export interface Post extends Document {
  postType: PostType;
  headline?: string;
  content: string;
  images?: string[];
  mediaVideos?: string[];
  compensation?: number;
  createdBy: Types.ObjectId;
  locationUrl?: string;
  itemCategory: string;
  postStatus: PostStatus;
}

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
    mediaVideos: { type: [String] },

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

export const Post = mongoose.model<Post>('Post', PostSchema);
