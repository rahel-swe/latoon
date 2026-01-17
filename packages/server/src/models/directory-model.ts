import mongoose, { Schema, Document } from 'mongoose';

const DirectorySchema = new Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    address: { type: String },
    contact: { type: String },
    description: { type: String },
  },
  { timestamps: true }
);

export const Directory = mongoose.model('Organization', DirectorySchema);
