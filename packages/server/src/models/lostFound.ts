import mongoose, { Schema, Document, Types } from 'mongoose'

export type LostFoundCategory =
  | 'documents'
  | 'electronics'
  | 'money'
  | 'people'
  | 'animals'
  | 'vehicles'
  | 'other'

export interface ILostFound extends Document {
  type: 'lost' | 'found'
  category: LostFoundCategory
  title: string
  description: string
  photos?: string[]
  reward?: number
  location?: {
    type: 'Point'
    coordinates: [number, number]
  }
  owner: Types.ObjectId
  status: 'open' | 'matched' | 'closed'
  isVerified: boolean
}

const LostFoundSchema = new Schema<ILostFound>(
  {
    type: {
      type: String,
      enum: ['lost', 'found'],
      required: true,
      index: true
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
        'other'
      ],
      required: true,
      index: true
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150
    },

    description: {
      type: String,
      required: true,
      trim: true
    },

    photos: [{ type: String }],

    reward: {
      type: Number,
      min: 0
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

    owner: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },

    status: {
      type: String,
      enum: ['open', 'matched', 'closed'],
      default: 'open',
      index: true
    },

    isVerified: {
      type: Boolean,
      default: false,
      index: true
    }
  },
  { timestamps: true }
)

// 🔍 Text search for matching
LostFoundSchema.index({
  title: 'text',
  description: 'text'
})

export const LostFound = mongoose.model<ILostFound>(
  'LostFound',
  LostFoundSchema
)
