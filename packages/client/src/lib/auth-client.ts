import { createAuthClient } from 'better-auth/react';
import { inferAdditionalFields } from 'better-auth/client/plugins';

const BASE_URL = import.meta.env.VITE_BASE_URL;

export const authClient = createAuthClient({
  baseURL: BASE_URL,
  fetchOptions: {
    cache: 'no-cache',
  },
  plugins: [
    inferAdditionalFields({
      user: {
        imageKey: {
          type: 'string',
        },
        phoneNumber: {
          type: 'string',
        },
        language: {
          type: 'string',
        },
        role: {
          type: 'string',
        },
      },
    }),
  ],
});
