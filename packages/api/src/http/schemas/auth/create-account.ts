import { z } from 'zod'

export const createAccountSchema = z
    .object({
        name: z
            .string()
            .trim()
            .min(3, 'Username must be at least 3 characters long')
            .max(100, 'Username must be at most 100 characters long'),

        email: z.email('Please provide a valid email address').trim().toLowerCase(),

        password: z
            .string()
            .min(8, 'Password must be at least 8 characters long')
            .max(128, 'Password must be at most 128 characters long')
            .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
            .regex(/[0-9]/, 'Password must contain at least one number')
            .regex(/^\S+$/, 'Password must not contain whitespace'),

        confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Passwords do not match',
        path: ['confirmPassword'],
    })

export type CreateAccountInput = z.infer<typeof createAccountSchema>
