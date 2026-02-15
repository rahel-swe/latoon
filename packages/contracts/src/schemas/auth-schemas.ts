import z from 'zod';

export const signInFormSchema = z.object({
  email: z
    .string()
    .trim()
    .nonempty('errors.email.required')
    .email('errors.email.invalid'),
  password: z
    .string()
    .min(1, 'errors.password.required')
    .max(20, 'errors.password.max'),
});

export const signUpFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .nonempty('errors.name.required')
      .min(2, 'errors.name.min')
      .max(27, 'errors.name.max'),
    email: z
      .string()
      .trim()
      .nonempty('errors.email.required')
      .email('errors.email.invalid'),
    password: z
      .string()
      .nonempty('errors.password.required')
      .min(8, 'errors.password.min')
      .max(20, 'errors.password.max'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'errors.passwords.mismatch',
    path: ['confirmPassword'],
  });
