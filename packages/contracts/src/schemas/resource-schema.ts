import z from "zod";

export const resourceTypeSchema = z.enum([
  "post",
  "comment",
  "reply",
  "document",
  "directory",
  "help",
  "event",
  "item",
  "media",
  "user",
  "message",
  "notification",
]);
