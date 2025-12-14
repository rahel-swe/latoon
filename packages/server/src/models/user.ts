import mongoose, { Schema, Document } from 'mongoose'

export interface IUser extends Document {
  name: string
  email?: string
  phone?: string
  photo?: string
  language?: 'pashto' | 'dari' | 'english'
  password_hash: string
  role: 'user' | 'verified' | 'organization' | 'admin'
  verification_status: 'pending' | 'approved' | 'rejected'
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },

    email: {
      type: String,
      lowercase: true,
      unique: true,
      sparse: true
    },

    phone: {
      type: String,
      unique: true,
      sparse: true
    },

    photo: {
      type: String // image URL (S3 / local / Cloudinary later)
    },

    language: {
      type: String,
      enum: ['pashto', 'dari', 'english'],
      default: 'pashto'
    },

    password_hash: { type: String, required: true },

    role: {
      type: String,
      enum: ['user', 'verified', 'organization', 'admin'],
      default: 'user'
    },

    verification_status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending'
    }
  },
  { timestamps: true }
)

export const User = mongoose.model<IUser>('User', UserSchema)
