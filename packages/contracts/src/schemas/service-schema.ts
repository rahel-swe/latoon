import z from "zod";
import { locationSchema } from "./entities-schema";

export const serviceCategoryEnum = ["school",
    "university",
    "police-office",
    "fire-department",
    "hospital",
    "government-office",
    "library",
    "transportation",
    "utility-service",
    "emergency-hotline",
    "sports-center",
    "education-center",
    "other"]

export const verificationStatusEnum = ["pending",
    "verified",
    "unverified",
    "rejected"]

export const serviceSchema = z.object({
    name: z.string(),
    category: z.enum(serviceCategoryEnum),
    address: z.string(),
    location: locationSchema.optional(),
    contact: z.object({
        phone: z.string().optional(),
        email: z.email().optional(),
        website: z.string().optional(),
        social: z.object({
            linkein: z.string().optional(),
            facebook: z.string().optional(),
            twitter: z.string().optional(),
            whatsapp: z.string().optional(),
        }),
        description: z.string().optional(),
        availability: z.string().optional(),
        // "24/7", "Sun-Thu 8am-5pm",
        coverageArea: z.string().optional(),
        verificationStatus: z.enum(verificationStatusEnum),
    })
})