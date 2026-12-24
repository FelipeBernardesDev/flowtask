import { z } from 'zod'

export const getUserResponseSchema = z.object({
    user: z.object({
        id: z.ulid(),
        name: z.string(),
        email: z.email(),
        createdAt: z.iso.datetime(),
        updatedAt: z.iso.datetime(),
    }),
})

export type GetUserResponse = z.infer<typeof getUserResponseSchema>
