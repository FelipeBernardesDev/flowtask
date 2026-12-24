import { z } from 'zod'
import { taskPrioritySchema } from './task-priority.js'
import { taskStatusSchema } from './task-status.js'

export const updateTaskStatusSchema = z.object({
    status: taskStatusSchema,
})

export const updateTaskStatusResponseSchema = z.object({
    task: z.object({
        id: z.ulid(),
        title: z.string(),
        description: z.string().nullable(),
        status: taskStatusSchema,
        priority: taskPrioritySchema,
        dueDate: z.iso.datetime().nullable(),
        createdAt: z.iso.datetime(),
        updatedAt: z.iso.datetime(),
    }),
})

export type UpdateTaskStatusInput = z.infer<typeof updateTaskStatusSchema>
export type UpdateTaskStatusResponse = z.infer<typeof updateTaskStatusResponseSchema>
