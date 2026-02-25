import type { PostType } from './post-types';

export type Event = {
  _id: string;
  content?: string;
  type: PostType;
  location: Location;
  startDate: Date;
  endDate?: Date;
  organizer: string; // userId or orgId
  status: 'draft' | 'pending' | 'upcoming' | 'ongoing' | 'past' | 'cancelled';
  verified: boolean;
  createdAt: Date;
  updatedAt: Date;
};
