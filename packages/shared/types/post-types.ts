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

export type PostCategory =
  | 'documents'
  | 'electronics'
  | 'money'
  | 'people'
  | 'animals'
  | 'vehicles'
  | 'other';

export type MediaType = 'image' | 'video' | 'audio' | 'document' | 'unknown';

export type PostMedia = {
  key: string;
  url: string;
  type: MediaType;
  file?: File;
  status?: 'preview' | 'uploading' | 'uploaded' | 'failed';
};

export type Post = {
  _id: string;
  postType: PostType;
  content: string | any;
  media: PostMedia[];
  compensation?: number;
  createdBy: string;
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  savesCount: number;
  locationUrl?: string;
  postCategory: PostCategory;
  postStatus: PostStatus;
  createdAt?: Date;
  updatedAt?: Date;
};

export type Like = {
  _id: string;
  postId: string;
  userId: string;
};

type Comment = {
  _id: string;
  postId: string;
  authorId: string;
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
