import mongoose, { Schema } from 'mongoose';

const UserSchema = new Schema(
   {
      name: { type: String, required: true },
      email: { type: String },
      emailVerified: { type: Boolean, default: false },
      phoneNumber: { type: String },
      language: { type: String, enum: ['pashto', 'dari', 'english'] },
      image: { type: String },
      imageKey: { type: String },
      role: {
         type: String,
         enum: ['user', 'admin', 'organization'],
         default: 'user',
      },
      verificationStatus: {
         type: String,
         enum: ['pending', 'verified', 'unverified'],
         default: 'pending',
      },
   },
   { timestamps: true }
);

export const UserModel = mongoose.model('User', UserSchema);
