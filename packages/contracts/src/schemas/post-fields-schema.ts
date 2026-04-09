import z from "zod";
import { locationSchema, mediaSchema } from "./entities-schema";

export const eventTypeSchema = z.enum([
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
]);

export const eventStatusSchema = z.enum(["active", "resolved", "archived"]);

export const postBaseSchema = z.object({
  event: z.boolean(),
  type: eventTypeSchema.optional(),
  content: z.string().optional(),
  location: locationSchema.optional(),
  media: z.array(mediaSchema).optional(),
  status: eventStatusSchema.optional(),
});
