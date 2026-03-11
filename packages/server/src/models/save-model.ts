import { Schema, model } from "mongoose";

const saveSchema = new Schema(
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

saveSchema.index({ user: 1, resourceId: 1, resourceType: 1 }, { unique: true }); // prevent duplicate likes

saveSchema.index({ resourceId: 1, resourceType: 1 });

export const SaveModel = model("Save", saveSchema);
