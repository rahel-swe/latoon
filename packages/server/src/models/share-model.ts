import { Schema, model } from "mongoose";

const shareSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    resourceId: { type: Schema.Types.ObjectId, required: true, index: true },
    resourceType: {
      type: String,
      enum: ["post"],
      required: true,
      index: true,
    },
  },
  { timestamps: true },
);

shareSchema.index(
  { user: 1, resourceId: 1, resourceType: 1 },
  { unique: true },
);
shareSchema.index({ resourceId: 1, resourceType: 1 });

export const ShareModel = model("Share", shareSchema);
