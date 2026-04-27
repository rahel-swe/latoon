import type z from 'zod';
import type { locationSchema } from '../schemas/entities-schema';

export type DateRange =
   | 'today'
   | 'yesterday'
   | 'last7days'
   | 'last30days'
   | 'custom';

export type VerificationStatus =
   | 'pending'
   | 'verified'
   | 'unverified'
   | 'rejected';

export type SortOrder = 'asc' | 'desc';

export type Author = {
   _id: string;
   name: string;
   image: string;
};

export type Location = z.Infer<typeof locationSchema>;

export type FileType = 'image' | 'video' | 'audio' | 'document' | 'unknown';

export type FileStatus = 'preview' | 'uploading' | 'uploaded' | 'failed';

export type AppFile = {
   key: string;
   url: string;
   type: FileType;
   file?: File;
   status: FileStatus;
};

export type Notification = {
   _id: string;
   user: string; // ref User
   type: 'post_update' | 'emergency_alert' | 'system';
   message: string;
   read: boolean;
   createdAt: Date;
};
