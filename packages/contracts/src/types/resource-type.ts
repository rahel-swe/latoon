import type z from "zod";
import type { resourceTypeSchema } from "../schemas/resource-schema";

export type ResourceType = z.infer<typeof resourceTypeSchema>;
