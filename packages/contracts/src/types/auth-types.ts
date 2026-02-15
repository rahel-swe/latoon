import type z from 'zod';
import type {
  signInFormSchema,
  signUpFormSchema,
} from '../schemas/auth-schemas';

export type signInFormType = z.infer<typeof signInFormSchema>;

export type signUpFormType = z.infer<typeof signUpFormSchema>;
