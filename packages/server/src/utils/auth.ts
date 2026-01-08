import { expo } from '@better-auth/expo';
import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { getClient } from '../database/db';

const client = await getClient();

export const auth = betterAuth({
  database: mongodbAdapter(client),
  plugins: [expo()],

  session: {
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60,
      strategy: 'compact',
    },
  },

  advanced: {
    useSecureCookies: true,
    defaultCookieAttributes: {
      sameSite: 'none',
      secure: true,
    },
  },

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
    modelName: 'users',
    additionalFields: {
      role: {
        type: 'string',
        input: false,
        required: false,
      },
      phoneNumber: {
        type: 'string',
        required: false,
      },
      imageKey: {
        type: 'string',
        required: false,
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

type Session = typeof auth.$Infer.Session;
