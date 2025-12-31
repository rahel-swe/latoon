export type Language = 'pashto' | 'dari' | 'english';

export type VerificationStatus = 'pending' | 'verified' | 'rejected';

export type UserRole = 'user' | 'admin' | 'organization';

export type User = {
  _id: string;
  name: string;
  email?: string;
  emailVerified: boolean;
  phoneNumber?: string;
  language?: Language;
  image?: string;
  role: UserRole;
  verificationStatus: VerificationStatus;
  createdAt: Date;
  updatedAt: Date;
};
