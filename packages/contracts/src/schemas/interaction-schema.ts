import z from "zod";

export const shareChannelSchema = z.enum([
  "copy_link",
  "twitter",
  "facebook",
  "linkedin",
  "email",
  "whatsapp",
]);
