import { Types } from 'mongoose';

export type PostType =
  | 'lost'
  | 'found'
  | 'notice'
  | 'help_request'
  | 'help_offer'
  | 'emergency'
  | 'news';

export type PostStatus =
  | 'open'
  | 'resolved'
  | 'active'
  | 'reported'
  | 'removed';

export interface Post {
  _id: string;
  postType: PostType;
  headline?: string;
  content: string;
  images?: string[];
  videos?: string[];
  compensation?: number;
  createdBy: string | Types.ObjectId;
  locationUrl?: string;
  itemCategory: string;
  postStatus: PostStatus;
  createdAt?: Date;
  updatedAt?: Date;
}
