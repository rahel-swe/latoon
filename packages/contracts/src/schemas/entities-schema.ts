import z from "zod";

export const locationSchema = z.object({
  latitude: z.number(),
  longitude: z.number(),
});

export const mediaSchema = z.object({
  url: z.string(),
  key: z.string(),
  type: z.enum(["image", "video", "audio", "document", "unknown"]),
  status: z.enum(["preview", "uploading", "uploaded", "failed"]),
  file: z.instanceof(File).optional(),
});
