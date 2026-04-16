import { createAuthClient } from 'better-auth/react';
import {
   inferAdditionalFields,
   usernameClient,
} from 'better-auth/client/plugins';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export const authClient = createAuthClient({
   baseURL: BASE_URL,
   fetchOptions: {
      credentials: 'include',
   },
   plugins: [
      usernameClient(),
      inferAdditionalFields({
         user: {
            imageKey: {
               type: 'string',
               required: false,
            },
            coverIamge: {
               type: 'string',
               required: false,
            },
            coverIamgeKey: {
               type: 'string',
               required: false,
            },
            phoneNumber: {
               type: 'string',
               required: false,
            },

            location: {
               type: 'string',
               required: false,
            },
            role: {
               type: 'string',
               required: false,
            },
            verificationStatus: {
               type: 'string',
               required: false,
            },
         },
      }),
   ],
});
