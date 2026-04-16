import mongoose, { Schema } from 'mongoose';
import { fileSchema } from './model-entities';
import { verificationStatusEnum } from '@contracts/shared/schemas/entities-schema';
import { serviceCategoryEnum } from '@contracts/shared/schemas/service-schema';

const ServiceSchema = new Schema(
   {
      author: {
         type: Schema.Types.ObjectId,
         ref: 'User',
         required: true,
         index: true,
      },
      name: {
         type: String,
         required: true,
         trim: true,
      },
      description: {
         type: String,
         required: true,
         trim: true,
      },
      category: {
         type: String,
         enum: serviceCategoryEnum,
         required: true,
      },
      address: {
         type: String,
         required: true,
         trim: true,
      },
      coverageArea: {
         type: String,
         required: false,
      },
      location: {
         latitude: Number,
         longitude: Number,
      },
      availability: {
         type: String,
         required: false,
      },
      verificationStatus: {
         type: String,
         enum: verificationStatusEnum,
         required: true,
         default: 'pending',
      },
      thumbnail: {
         type: fileSchema,
         required: false,
      },
      contact: {
         phone: {
            type: String,
            required: false,
         },
         email: {
            type: String,
            required: false,
         },
         website: {
            type: String,
            required: false,
         },
         social: {
            linkedin: String,
            facebook: String,
            twitter: String,
            telegram: String,
            whatsapp: String,
         },
      },
   },
   { timestamps: true }
);

ServiceSchema.index({ name: 'text', category: 'text', address: 'text' });
ServiceSchema.index({ category: 1 });

export const ServiceModel = mongoose.model('Service', ServiceSchema);
