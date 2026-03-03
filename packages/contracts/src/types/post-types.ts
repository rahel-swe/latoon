import type z from "zod";
import type { postSchema } from "../schemas/post-schemas";
import type { AppFile } from "./file-types";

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

export type PostAuthor = {
  _id: string;
  name: string;
  image: string;
};

export type Location = { longitude: number; latitude: number };

export type Post = {
  _id: string;
  event: boolean;
  type?: EventType;
  content?: string | any;
  media?: AppFile[];
  author: PostAuthor;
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
  user: { _id: string; image?: string; name: string };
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
  author: { _id: string; image?: string; name: string };
  text: string;
  createdAt: Date;
};

export type Share = {
  _id: string;
  postId: string;
  user: { _id: string; image?: string; name: string };
};

export type Save = {
  _id: string;
  postId: string;
  user: { _id: string; image?: string; name: string };
};

export type PostFormType = z.infer<typeof postSchema>;
