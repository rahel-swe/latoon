import type { LocationType } from './post-types';

export type DirectoryCategoryType =
  | 'school'
  | 'university'
  | 'police-office'
  | 'fire-department'
  | 'hospital'
  | 'government-office'
  | 'library'
  | 'transportation'
  | 'utility-service' // electricity, water, telecom
  | 'emergency-hotline'
  | 'other';

export type Directory = {
  _id: string;
  name: string;
  category: DirectoryCategoryType;
  address: string;
  location?: LocationType;
  contact: {
    phone?: string;
    email?: string;
    website?: string;
    social?: {
      linkedin?: string;
      facebook?: string;
      twitter?: string;
      whatsapp?: string;
    };
  };
  description?: string;
  availability?: string; // e.g. "24/7", "Mon-Fri 8am-5pm"
  coverageArea?: string; // e.g. "Kabul City", "Nationwide"
  verificationStatus?: 'verified' | 'pending' | 'unverified';
  createdAt: Date;
  updatedAt: Date;
};
