import z from "zod";

export const locationSchema = z.object({
  latitude: z.number(),
  longitude: z.number(),
});

export const fileTypeEnum = ["image", "video", "audio", "document", "unknown"];
export const fileStatusEnum = ["preview", "uploading", "uploaded", "failed"];

export const channelEnum = [
  "copy_link",
  "twitter",
  "facebook",
  "linkedin",
  "email",
  "whatsapp",
];

export const fileSchema = z.object({
  url: z.string(),
  key: z.string(),
  type: z.enum(fileTypeEnum),
  status: z.enum(fileStatusEnum),
  file: z.instanceof(File).optional(),
});

export const verificationStatusEnum = [
  "pending",
  "verified",
  "unverified",
  "rejected",
];
