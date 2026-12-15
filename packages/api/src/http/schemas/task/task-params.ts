import { z } from 'zod'

export const taskParamsSchema = z.object({
    id: z.ulid(),
})

export type TaskParams = z.infer<typeof taskParamsSchema>
