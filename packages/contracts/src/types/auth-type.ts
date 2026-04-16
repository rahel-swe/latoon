import type z from 'zod';
import type {
   signInFormSchema,
   signUpFormSchema,
} from '../schemas/auth-schema';

export const authErrorKeys = {
   emailRequired: 'errors.email.required',
   emailInvalid: 'errors.email.invalid',
   passwordRequired: 'errors.password.required',
   passwordMax: 'errors.password.max',
   nameRequired: 'errors.name.required',
   nameMin: 'errors.name.min',
   nameMax: 'errors.name.max',
   passwordMin: 'errors.password.min',
   passwordsMismatch: 'errors.passwords.mismatch',
} as const;

export type AuthErrorKeys = (typeof authErrorKeys)[keyof typeof authErrorKeys];

export type signInFormType = z.infer<typeof signInFormSchema>;

export type signUpFormType = z.infer<typeof signUpFormSchema>;
