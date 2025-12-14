import mongoose, { Schema, Document, Types } from 'mongoose'

export type PostType =
  | 'notice'
  | 'help_request'
  | 'help_offer'
  | 'emergency'
  | 'news'

export interface IPost extends Document {
  type: PostType
  title?: string
  content: string
  media?: string[]
  author: Types.ObjectId
  location?: {
    type: 'Point'
    coordinates: [number, number] // [lng, lat]
  }
  status: 'active' | 'reported' | 'removed'
}

const PostSchema = new Schema<IPost>(
  {
    type: {
      type: String,
      enum: ['notice', 'help_request', 'help_offer', 'emergency', 'news'],
      required: true,
      index: true
    },

    title: {
      type: String,
      trim: true,
      maxlength: 150
    },

    content: {
      type: String,
      required: true,
      trim: true
    },

    media: [{ type: String }],

    author: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },

    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: {
        type: [Number],
        index: '2dsphere'
      }
    },

    status: {
      type: String,
      enum: ['active', 'reported', 'removed'],
      default: 'active',
      index: true
    }
  },
  { timestamps: true }
)

// 🔍 Text search index
PostSchema.index({ title: 'text', content: 'text' })

export const Post = mongoose.model<IPost>('Post', PostSchema)
