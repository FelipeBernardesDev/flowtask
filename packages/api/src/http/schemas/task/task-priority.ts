import { z } from 'zod'

export const taskPrioritySchema = z.enum(['LOW', 'MEDIUM', 'HIGH'])

export type TaskPriority = z.infer<typeof taskPrioritySchema>
