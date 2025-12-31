import 'better-auth';

declare module 'better-auth' {
  interface BetterAuthUser {
    _id: string;
    name: string;
    email?: string;
    emailVerified: boolean;
    phone?: string;
    language?: 'pashto' | 'dari' | 'english';
    image?: string;
    role: 'user' | 'verified' | 'organization' | 'admin';
    verificationStatus: 'pending' | 'approved' | 'rejected';
  }
}
