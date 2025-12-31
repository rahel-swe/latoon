import mongoose, { Schema } from 'mongoose';
import type { User } from 'shared';

const UserSchema = new Schema<User>(
  {
    name: { type: String, required: true },
    email: {
      type: String,
      lowercase: true,
      unique: true,
      sparse: true,
    },
    phone: {
      type: String,
      unique: true,
      sparse: true,
    },

    image: { type: String },

    emailVerified: { type: Boolean, default: false },

    language: {
      type: String,
      enum: ['pashto', 'dari', 'english'],
      default: 'pashto',
    },
    role: {
      type: String,
      enum: ['user', 'verified', 'organization', 'admin'],
      default: 'user',
    },

    verificationStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

export const UserModel = mongoose.model<User>('User', UserSchema);
