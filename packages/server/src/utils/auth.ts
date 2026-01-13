import { expo } from '@better-auth/expo';
import { betterAuth, isProduction } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { getClient } from '../database/db';
import { sendEmail } from './email';
import { loadTemplate } from './load-templates';

const client = await getClient();

export const auth = betterAuth({
  database: mongodbAdapter(client),
  plugins: [expo()],
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60,
    },
  },

  trustedOrigins: [
    Bun.env.CLIENT_URL,
    Bun.env.SERVER_URL,
    'http://localhost:3000',
    'http://localhost:5173',
    'http://localhost:4173',
    'latoon-ma://*',
    ...(process.env.NODE_ENV === 'development'
      ? [
          'exp://',
          'exp://**',
          'exp://192.168.*.*:*/**',
          'http://localhost:3000',
        ]
      : []),
  ],

  advanced: {
    defaultCookieAttributes: {
      sameSite: isProduction ? 'none' : 'lax',
      secure: isProduction ? true : false,
      httpOnly: true,
    },
    useSecureCookies: isProduction,

    cookies: {
      session_token: {
        attributes: {
          httpOnly: true,
          sameSite: isProduction ? 'none' : 'lax',
          secure: isProduction ? true : false,
          path: '/',
        },
      },
    },
  },

  secret: Bun.env.BETTER_AUTH_SECRET,

  emailVerification: {
    sendVerificationEmail: async ({ user, url }, request) => {
      void sendEmail({
        to: user.email,
        subject: 'Verify your email address',
        html: loadTemplate('verify-email-template.html')
          .replace('{{name}}', user.name || 'there')
          .replace('{{url}}', url),
      });
    },
    autoSignInAfterVerification: true,
    sendOnSignUp: true,
    sendOnSignIn: true,
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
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
      verificationStatus: {
        type: 'string',
        required: false,
      },
      location: {
        type: 'string',
        required: false,
      },
    },
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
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
