import mongoose, { Schema } from "mongoose";
import { fileSchema } from "./model-entities";
import { verificationStatusEnum } from "@contracts/shared/schemas/entities-schema";
import { serviceCategoryEnum } from "@contracts/shared/schemas/service-schema";

const ServiceSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: serviceCategoryEnum,
      required: true,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      latitude: Number,
      longitude: Number,
    },
    thumbnail: {
      type: fileSchema,
      required: false,
    },
    contact: {
      phone: {
        type: String,
        required: false,
      },
      email: {
        type: String,
        required: false,
      },
      website: {
        type: String,
        required: false,
      },
      social: {
        linkedin: {
          type: String,
          required: false,
        },
        facebook: {
          type: String,
          required: false,
        },
        twitter: {
          type: String,
          required: false,
        },
        telegram: {
          type: String,
          required: false,
        },
        whatsapp: {
          type: String,
          required: false,
        },
      },
      description: {
        type: String,
        required: false,
        trim: true,
      },
      availability: {
        type: String,
        required: false,
      },
      coverageArea: {
        type: String,
        required: false,
      },
      verificationStatus: {
        type: String,
        enum: verificationStatusEnum,
        required: true,
      },
    },
  },
  { timestamps: true },
);

ServiceSchema.index({ name: "text", category: "text", address: "text" });
ServiceSchema.index({ category: 1 });

export const ServiceModel = mongoose.model("Service", ServiceSchema);
