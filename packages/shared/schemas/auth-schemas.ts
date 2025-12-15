import z from 'zod';

export const loginFormSchema = z.object({
  email: z
    .string()
    .trim()
    .nonempty('Please enter your email')
    .email('Invalid email address.'),
  password: z
    .string()
    .min(1, 'Please enter your password')
    .max(20, 'Password must be at most 20 characters.'),
});

export const signupFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .nonempty('Please enter your full name')
      .min(2, ' Full Name must be at least 2 charecters.')
      .max(27, 'full name must be at most 27 charecters.'),
    email: z
      .string()
      .trim()
      .nonempty('Please enter your email')
      .email('Invalid email address.'),
    password: z
      .string()
      .nonempty('Please enter your password')
      .min(8, 'Password must be at least 8 charecters.')
      .max(20, 'Password must be at most 20 characters.'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });
