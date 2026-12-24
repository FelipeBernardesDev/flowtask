import { z } from 'zod'
import { taskPrioritySchema } from './task-priority.js'
import { taskStatusSchema } from './task-status.js'

export const createTaskSchema = z.object({
    title: z
        .string()
        .trim()
        .min(3, 'Title must be at least 3 characters long')
        .max(150, 'Title must be at most 150 characters long'),

    description: z
        .string()
        .trim()
        .max(2000, 'Description must be at most 2000 characters long')
        .nullish(),

    status: taskStatusSchema.optional(),

    priority: taskPrioritySchema.optional(),

    dueDate: z.iso.datetime('Invalid due date format').nullish(),
})

export const createTaskResponseSchema = z.object({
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

export type CreateTaskInput = z.infer<typeof createTaskSchema>
export type CreateTaskResponse = z.infer<typeof createTaskResponseSchema>
