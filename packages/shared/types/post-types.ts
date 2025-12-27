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

export type PostMedia = {
  file: File;
  url: string;
  type: 'image' | 'video';
};

export interface Post {
  _id: string;
  postType: PostType;
  content: string | any;
  images?: string[];
  videos?: string[];
  compensation?: number;
  createdBy: string;
  locationUrl?: string;
  itemCategory: string;
  postStatus: PostStatus;
  createdAt?: Date;
  updatedAt?: Date;
}
