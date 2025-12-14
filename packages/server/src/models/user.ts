import mongoose, { Schema, Document } from 'mongoose'

export interface IUser extends Document {
  name: string
  email?: string
  phone?: string
  password_hash: string
  role: 'user' | 'verified' | 'organization' | 'admin'
  verification_status: 'pending' | 'approved' | 'rejected'
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },

    email: {
      type: String,
      unique: true,
      sparse: true,
      lowercase: true
    },

    phone: {
      type: String,
      unique: true,
      sparse: true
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
