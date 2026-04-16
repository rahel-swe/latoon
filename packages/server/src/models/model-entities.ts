import {
   fileStatusEnum,
   fileTypeEnum,
} from '@contracts/shared/schemas/entities-schema';
import type { AppFile } from '@contracts/shared/types/entities-type';
import { Schema } from 'mongoose';

export const fileSchema = new Schema<AppFile>(
   {
      key: { type: String },
      url: { type: String },
      type: {
         type: String,
         enum: fileTypeEnum,
      },
      status: {
         type: String,
         enum: fileStatusEnum,
      },
   },
   { _id: false }
);
