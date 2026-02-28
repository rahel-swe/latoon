import mongoose, { Schema, Document } from 'mongoose';

export type DirectoryType =
  | 'hospital'
  | 'police'
  | 'office'
  | 'school'
  | 'university'
  | 'ngo'
  | 'other';

export interface IDirectory extends Document {
  name: string;
  type: DirectoryType;
  phone?: string;
  email?: string;
  address?: string;
  isActive: boolean;
}

const DirectorySchema = new Schema<IDirectory>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    type: {
      type: String,
      enum: [
        'hospital',
        'police',
        'office',
        'school',
        'university',
        'ngo',
        'other',
      ],
      required: true,
      index: true,
    },

    phone: String,
    email: String,
    address: String,

    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  { timestamps: true },
);

DirectorySchema.index({ name: 'text', address: 'text' });

export const DirectoryModel = mongoose.model<IDirectory>(
  'Directory',
  DirectorySchema,
);
