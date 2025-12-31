import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { getClient } from '../database/db';
import { expo } from '@better-auth/expo';
import { phoneNumber } from 'better-auth/plugins';

const client = await getClient();

export const auth = betterAuth({
  database: mongodbAdapter(client),
  plugins: [expo()],

  secret: Bun.env.BETTER_AUTH_SECRET,
  trustedOrigins: [
    Bun.env.CLIENT_URL,
    'latoon-ma://*',
    // Development mode - Expo's exp:// scheme with local IP ranges
    ...(Bun.env.NODE_ENV === 'development'
      ? [
          'exp://', // Trust all Expo URLs (prefix matching)
          'exp://**', // Trust all Expo URLs (wildcard matching)
          'exp://192.168.*.*:*/**', // Trust 192.168.x.x IP range with any port and path
        ]
      : []),
  ],

  emailAndPassword: {
    enabled: true,
  },
  user: {
    modelName: 'UserModel',
    additionalFields: {
      role: {
        type: 'string',
        enum: ['user', 'admin', 'organization'],
        default: 'user',
        input: false,
      },
      phoneNumber: {
        type: 'string',
        input: false,
      },
    },
  },

  socialProviders: {
    google: {
      clientId: Bun.env.GOOGLE_CLIENT_ID,
      clientSecret: Bun.env.GOOGLE_CLIENT_SECRET,
      accessType: 'offline',
      prompt: 'select_account consent',
      mapProfileToUser: (profile) => ({
        name: profile.name,
        emailVerified: profile.email_verified,
        image: profile.picture,
      }),
    },
  },
});
