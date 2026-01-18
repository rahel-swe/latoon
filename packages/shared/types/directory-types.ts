export type DirectoryCategoryType =
  | 'school'
  | 'police-office'
  | 'fire-department'
  | 'hospital'
  | 'other';

export type Directory = {
  _id: string;
  name: string;
  category: DirectoryCategoryType;

  address: string;
  contact: string;
  description?: string;
};
