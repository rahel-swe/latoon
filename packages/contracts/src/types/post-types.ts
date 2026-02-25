import type z from 'zod';
import type { postSchema } from '../schemas/post-schemas';
import type { AppFile } from './file-types';

export type PostType =
  | 'traffic'
  | 'announcement'
  | 'news'
  | 'event'
  | 'service_update'
  | 'safety_notice'
  | 'question'
  | 'offer_help'
  | 'market'
  | 'community_report'
  | 'info';

export type PostStatus = 'active' | 'resolved' | 'archived';

export type PostCategoryType =
  | 'documents'
  | 'electronics'
  | 'money'
  | 'people'
  | 'animals'
  | 'vehicles'
  | 'other';

export type PostAuthor = {
  _id: string;
  name: string;
  image: string;
};

export type Location = { longitude: number; latitude: number };

export type Post = {
  _id: string;
  type: PostType;
  content?: string | any;
  media?: AppFile[];
  author: PostAuthor;
  comments: Comment[];
  shares: Share[];
  saves: Save[];
  location: Location;
  status: PostStatus;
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
  author: string;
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
