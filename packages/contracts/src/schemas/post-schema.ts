import z from "zod";
import { locationSchema, mediaSchema } from "./entities-schema";

// Base schema
const baseSchema = z.object({
  event: z.boolean(),
  type: z
    .enum([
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
    ])
    .optional(),
  content: z.string().optional(),
  location: locationSchema.optional(),
  media: z.array(mediaSchema).optional(),
  status: z.enum(["active", "resolved", "archived"]).optional(),
});

// Conditional refinement
export const postSchema = baseSchema
  .refine(
    (data) => !!(data.content?.trim() || (data.media && data.media.length > 0)),
    {
      message: "Post must have either content or media",
      path: ["media"],
    },
  )
  .refine(
    ({ event, type, location }) => {
      if (event) return !!type && !!location;

      return true;
    },
    {
      message: "Event posts require both type and location",
      path: ["location"], // points error to location for clarity
    },
  );
