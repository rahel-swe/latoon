import { postBaseSchema } from "./post-fields-schema";

export const postSchema = postBaseSchema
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
