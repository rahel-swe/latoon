import mongoose, { Schema, Document } from 'mongoose';
import { ServiceCategoryType } from '@contracts/shared/types/service-type';

const ServiceSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    category: {
      type: String,
      enum: Object.values(ServiceCategoryType),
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
