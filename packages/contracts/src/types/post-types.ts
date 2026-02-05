import type z from 'zod';
import type { postSchema } from '../schemas/post-schemas';

export type PostType =
  | 'lost'
  | 'found'
  | 'notice'
  | 'help_request'
  | 'help_offer'
  | 'emergency'
  | 'news';

export type PostStatus = 'open' | 'resolved' | 'active' | undefined;

export type PostCategoryType =
  | 'documents'
  | 'electronics'
  | 'money'
  | 'people'
  | 'animals'
  | 'vehicles'
  | 'other';

export type FileType = 'image' | 'video' | 'audio' | 'document' | 'unknown';

export type FileState = 'preview' | 'uploading' | 'uploaded' | 'failed';

export type AppFile = {
  key: string;
  url: string;
  type: FileType;
  file?: File;
  status: FileState;
};

export type PostAuthor = {
  _id: string;
  name: string;
  image: string;
};

export type LocationType = { latitude: number; longitude: number };

export type Post = {
  _id: string;
  type: PostType;
  content?: string | any;
  media?: AppFile[];
  reward?: number;
  author: PostAuthor;
  likesCount?: number;
  commentsCount?: number;
  sharesCount?: number;
  savesCount?: number;
  location?: LocationType;
  category: PostCategoryType;
  status?: PostStatus;
  createdAt?: Date;
  updatedAt?: Date;
};

export type Report = {
  _id: string;
  postId: string;
  userId: string;
  reason?: string;
  createdAt: Date;
};

export type Like = {
  _id: string;
  postId: string;
  userId: string;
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
  userId: string;
};

export type Save = {
  _id: string;
  postId: string;
  userId: string;
};

export type PostFormType = z.infer<typeof postSchema>;
