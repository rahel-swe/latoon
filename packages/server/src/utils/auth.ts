import { expo } from '@better-auth/expo';
import { betterAuth, isProduction } from 'better-auth';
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
    ...(isProduction
      ? {
          defaultCookieAttributes: {
            sameSite: 'none', // Changed from 'lax' for cross-domain
            secure: true,
          },
          useSecureCookies: true,
          // Remove crossSubDomainCookies - not needed for different domains
        }
      : {
          defaultCookieAttributes: {
            sameSite: 'lax',
            secure: false,
          },
          useSecureCookies: false,
        }),

    cookies: {
      session_token: {
        attributes: {
          httpOnly: true,
          sameSite: isProduction ? 'none' : 'lax', // Changed for cross-domain
          path: '/',
          ...(isProduction
            ? {
                secure: true,
                // Remove domain - not needed for different domains
              }
            : {}),
        },
      },
    },
  },

  secret: Bun.env.BETTER_AUTH_SECRET,

  // Add your actual Vercel client URL here
  trustedOrigins: [
    Bun.env.CLIENT_URL,
    'latoon-ma://*',
    // Development mode - Expo's exp:// scheme with local IP ranges
    ...(Bun.env.NODE_ENV === 'development'
      ? [
          'exp://',
          'exp://**',
          'exp://192.168.*.*:*/**',
          'http://localhost:3000', // Add localhost for development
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
