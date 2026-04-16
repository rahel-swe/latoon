import z from 'zod';
import { authErrorKeys } from '../types/auth-type';

export const signInFormSchema = z.object({
   email: z
      .string()
      .trim()
      .nonempty(authErrorKeys.emailRequired)
      .email(authErrorKeys.emailInvalid),
   password: z
      .string()
      .min(1, authErrorKeys.passwordRequired)
      .max(20, authErrorKeys.passwordMax),
});

export const signUpFormSchema = z
   .object({
      name: z
         .string()
         .trim()
         .nonempty(authErrorKeys.nameRequired)
         .min(2, authErrorKeys.nameMin)
         .max(16, authErrorKeys.nameMax),
      email: z
         .string()
         .trim()
         .nonempty(authErrorKeys.emailRequired)
         .email(authErrorKeys.emailInvalid),
      password: z
         .string()
         .nonempty(authErrorKeys.passwordRequired)
         .min(8, authErrorKeys.passwordMin)
         .max(20, authErrorKeys.passwordMax),
      confirmPassword: z.string(),
   })
   .refine((data) => data.password === data.confirmPassword, {
      message: authErrorKeys.passwordsMismatch,
      path: ['confirmPassword'],
   });
