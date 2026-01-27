import type z from 'zod';
import type {
  loginFormSchema,
  signupFormSchema,
} from '../schemas/auth-schemas';

export type loginFormType = z.infer<typeof loginFormSchema>;

export type signupFormType = z.infer<typeof signupFormSchema>;
