import type z from "zod";
import type { postSchema } from "../schemas/post-schema";
import type { AppFile, Author, Location } from "./entities-type";
import type { commentSchema } from "../schemas/comment-schema";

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

export type EventStatus = "active" | "resolved" | "archived";
// status: 'draft' | 'pending' | 'upcoming' | 'ongoing' | 'past' | 'cancelled';

export type Post = {
  _id: string;
  event: boolean;
  type?: EventType;
  content?: string | any;
  media?: AppFile[];
  author: Author;
  location: Location;
  status?: EventStatus;
  verified: boolean;
  startDate: Date;
  endDate?: Date;
  createdAt: Date;
  updatedAt: Date;
};

export type Report = {
  _id: string;
  resourceId: string;
  resourceType: string;
  user: Author;
  reason?: string;
  createdAt: Date;
};

export type Comment = {
  _id: string;
  postId: string;
  parentId?: string;
  author: Author;
  content: string;
  createdAt: Date;
};

export type Like = {
  _id: string;
  resourceId: string;
  resourceType: string;
  user: { _id: string; image?: string; name: string };
};

export type Share = {
  _id: string;
  resourceId: string;
  resourceType: string;
  user: Author;
  channel: ShareChannel;
  createdAt: Date;
};

export type ShareChannel =
  | "copy_link"
  | "twitter"
  | "facebook"
  | "linkedin"
  | "email"
  | "whatsapp";

export type Save = {
  _id: string;
  resourceId: string;
  resourceType: string;
  user: Author;
};

export type PostFormType = z.infer<typeof postSchema>;

export type CommentFormType = z.infer<typeof commentSchema>;
