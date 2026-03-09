import type { AppFile } from "@contracts/shared/types/entities-type";
import mongoose, { Schema } from "mongoose";

const mediaSchema = new Schema<AppFile>(
  {
    key: { type: String },
    url: { type: String },
    type: {
      type: String,
      enum: ["image", "video", "audio", "document", "unknown"],
    },
    status: {
      type: String,
      enum: ["preview", "uploading", "uploaded", "failed"],
    },
  },
  { _id: false },
);

const PostSchema = new Schema(
  {
    event: {
      type: Boolean,
      default: false,
    },
    type: {
      type: String,
      required: false,
      enum: [
        "traffic",
        "announcement",
        "news",
        "event",
        "service_update",
        "safety_notice",
        "question",
        "offer_help",
        "market",
        "community_report",
        "info",
      ],
    },

    content: {
      type: String,
      trim: true,
    },

    media: [mediaSchema],

    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    location: {
      latitude: Number,
      longitude: Number,
    },

    status: {
      type: String,
      enum: ["active", "resolved", "archived"],
      index: true,
      required: false,
    },
    verified: {
      type: Boolean,
      default: false,
    },
    startDate: {
      type: Date,
      default: Date.now(),
    },
    endDate: {
      type: Date,
    },
  },
  { timestamps: true },
);

PostSchema.index({ content: "text", type: "text" });

export const PostModel = mongoose.model("Post", PostSchema);
