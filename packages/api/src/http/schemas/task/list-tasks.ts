import { z } from 'zod'
import { taskPrioritySchema } from './task-priority.js'
import { taskStatusSchema } from './task-status.js'

export const listTasksQuerySchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    status: taskStatusSchema.optional(),
    priority: taskPrioritySchema.optional(),
    search: z.string().trim().min(1).max(150).optional(),
})

export const listTasksResponseSchema = z.object({
    tasks: z.array(
        z.object({
            id: z.ulid(),
            title: z.string(),
            description: z.string().nullable(),
            status: taskStatusSchema,
            priority: taskPrioritySchema,
            dueDate: z.iso.datetime().nullable(),
            createdAt: z.iso.datetime(),
            updatedAt: z.iso.datetime(),
        }),
    ),
    meta: z.object({
        page: z.number().int(),
        limit: z.number().int(),
        total: z.number().int(),
        totalPages: z.number().int(),
    }),
})

export type ListTasksQuery = z.infer<typeof listTasksQuerySchema>
export type ListTasksResponse = z.infer<typeof listTasksResponseSchema>
