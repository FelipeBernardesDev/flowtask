import { z } from 'zod'

export const taskStatusSchema = z.enum(['TODO', 'IN_PROGRESS', 'COMPLETED', 'CANCELED'])

export type TaskStatus = z.infer<typeof taskStatusSchema>
