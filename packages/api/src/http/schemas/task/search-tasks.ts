import { z } from 'zod'
import { taskPrioritySchema } from './task-priority.js'
import { taskStatusSchema } from './task-status.js'

export const searchTasksQuerySchema = z.object({
    q: z
        .string()
        .trim()
        .min(1, 'Search query must not be empty')
        .max(150, 'Search query must be at most 150 characters long'),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
})

export const searchTasksResponseSchema = z.object({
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

export type SearchTasksQuery = z.infer<typeof searchTasksQuerySchema>
export type SearchTasksResponse = z.infer<typeof searchTasksResponseSchema>
