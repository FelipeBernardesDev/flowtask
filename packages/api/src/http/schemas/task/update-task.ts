import { z } from 'zod'
import { taskPrioritySchema } from './task-priority.js'
import { taskStatusSchema } from './task-status.js'

export const updateTaskSchema = z
    .object({
        title: z
            .string()
            .trim()
            .min(3, 'Title must be at least 3 characters long')
            .max(150, 'Title must be at most 150 characters long')
            .optional(),

        description: z
            .string()
            .trim()
            .max(2000, 'Description must be at most 2000 characters long')
            .nullish(),

        status: taskStatusSchema.optional(),

        priority: taskPrioritySchema.optional(),

        dueDate: z.iso.datetime('Invalid due date format').nullish(),
    })
    .refine((data) => Object.values(data).some((value) => value !== undefined), {
        message: 'At least one field must be provided',
    })

export const updateTaskResponseSchema = z.object({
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

export type UpdateTaskInput = z.infer<typeof updateTaskSchema>
export type UpdateTaskResponse = z.infer<typeof updateTaskResponseSchema>
