import type z from "zod";
import type { postSchema } from "../schemas/post-schema";
import type { AppFile, Author, Location } from "./entities-type";

export type EventType =
  | "traffic"
  | "announcement"
  | "news"
  | "event"
  | "service_update"
  | "safety_notice"
  | "question"
  | "offer_help"
  | "market"
  | "community_report"
  | "info";

export type PostStatus = "active" | "resolved" | "archived";
// status: 'draft' | 'pending' | 'upcoming' | 'ongoing' | 'past' | 'cancelled';

export type PostCategoryType =
  | "documents"
  | "electronics"
  | "money"
  | "people"
  | "animals"
  | "vehicles"
  | "other";

export type Post = {
  _id: string;
  event: boolean;
  type?: EventType;
  content?: string | any;
  media?: AppFile[];
  author: Author;
  location: Location;
  status?: PostStatus;
  verified: boolean;
  startDate: Date;
  endDate?: Date;
  createdAt: Date;
  updatedAt: Date;
};

export type Report = {
  _id: string;
  postId: string;
  user: Author;
  reason?: string;
  createdAt: Date;
};

export type Like = {
  _id: string;
  postId: string;
  user: { _id: string; image?: string; name: string };
};

export type Comment = {
  _id: string;
  postId: string;
  reply: string[];
  author: Author;
  text: string;
  createdAt: Date;
};

export type Share = {
  _id: string;
  postId: string;
  user: Author;
};

export type Save = {
  _id: string;
  postId: string;
  user: Author;
};

export type PostFormType = z.infer<typeof postSchema>;
