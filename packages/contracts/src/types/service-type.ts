import z from "zod";
import type { Location, VerificationStatus } from "./entities-type";
import { serviceSchema } from "../schemas/service-schema";

export type ServiceCategoryType =
  | "school"
  | "university"
  | "police-office"
  | "fire-department"
  | "hospital"
  | "government-office"
  | "library"
  | "transportation"
  | "utility-service"
  | "emergency-hotline"
  | "health-center"
  | "education-center"
  | "other";

export type Service = {
  _id: string;
  name: string;
  category: ServiceCategoryType;
  address: string;
  location?: Location;
  contact: {
    phone?: string;
    email?: string;
    website?: string;
    social?: {
      linkedin?: string;
      facebook?: string;
      twitter?: string;
      whatsapp?: string;
    };
  };
  description?: string;
  availability?: string; // e.g. "24/7", "Sun-Thu 8am-5pm"
  coverageArea?: string; // e.g. "Kabul City", "Nationwide"
  verificationStatus?: VerificationStatus;
  createdAt: Date;
  updatedAt: Date;
};

export type ServiceFormType = z.infer<typeof serviceSchema>
