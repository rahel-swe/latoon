import { Schema, model } from 'mongoose';

const shareSchema = new Schema(
   {
      user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
      resourceId: { type: Schema.Types.ObjectId, required: true, index: true },
      resourceType: {
         type: String,
         required: true,
         index: true,
      },
      channel: {
         type: String,
         enum: [
            'copy_link',
            'twitter',
            'facebook',
            'linkedin',
            'email',
            'whatsapp',
         ],
         required: true,
         index: true,
      },
   },
   { timestamps: true }
);

shareSchema.index({ resourceId: 1, resourceType: 1 });

export const ShareModel = model('Share', shareSchema);

export async function ensureShareIndexes() {
   await ShareModel.syncIndexes();
}
