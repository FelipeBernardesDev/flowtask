import { z } from 'zod'

export const updateUserSchema = z
    .object({
        name: z
            .string()
            .trim()
            .min(3, 'Username must be at least 3 characters long')
            .max(100, 'Username must be at most 100 characters long')
            .optional(),

        email: z.email('Please provide a valid email address').trim().toLowerCase().optional(),
    })
    .refine((data) => Object.values(data).some((value) => value !== undefined), {
        message: 'At least one field must be provided',
    })

export const updateUserResponseSchema = z.object({
    user: z.object({
        id: z.ulid(),
        name: z.string(),
        email: z.email(),
        createdAt: z.iso.datetime(),
        updatedAt: z.iso.datetime(),
    }),
})

export type UpdateUserInput = z.infer<typeof updateUserSchema>
export type UpdateUserResponse = z.infer<typeof updateUserResponseSchema>
