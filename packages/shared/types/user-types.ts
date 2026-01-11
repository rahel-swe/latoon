export type Language = 'pashto' | 'dari' | 'english';

export type VerificationStatus = 'pending' | 'verified' | 'rejected';

export type UserRole = 'user' | 'admin' | 'organization';

export type User = {
  id: string;
  name: string;
  email?: string;
  emailVerified?: boolean;
  phoneNumber?: string;
  language?: Language;
  image?: string;
  role?: UserRole;
  verificationStatus?: VerificationStatus;
  createdAt: Date;
  updatedAt: Date;
};

export type Session = {
  session: {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    userId: string;
    expiresAt: Date;
    token: string;
    ipAddress?: string | null | undefined;
    userAgent?: string | null | undefined;
  };
  user: {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    email: string;
    emailVerified: boolean;
    name: string;
    image?: string | null | undefined;
    role: string;
    phoneNumber: string;
    imageKey?: string;
  };
};
