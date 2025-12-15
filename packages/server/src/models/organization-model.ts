import mongoose, { Schema, Document } from 'mongoose';

export interface IOrganization extends Document {
  name: string;
  category: string;
  address?: string;
  contact?: string;
  description?: string;
}

const OrganizationSchema = new Schema<IOrganization>(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    address: { type: String },
    contact: { type: String },
    description: { type: String },
  },
  { timestamps: true }
);

export const Organization = mongoose.model<IOrganization>(
  'Organization',
  OrganizationSchema
);
