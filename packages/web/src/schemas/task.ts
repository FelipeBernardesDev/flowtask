import { z } from 'zod'

export const taskStatusSchema = z.enum(['TODO', 'IN_PROGRESS', 'COMPLETED', 'CANCELED'])
export const taskPrioritySchema = z.enum(['LOW', 'MEDIUM', 'HIGH'])

export const taskFormSchema = z.object({
    title: z
        .string()
        .trim()
        .min(3, 'Título deve ter pelo menos 3 caracteres')
        .max(150, 'Título deve ter no máximo 150 caracteres'),
    description: z
        .string()
        .trim()
        .max(2000, 'Descrição deve ter no máximo 2000 caracteres')
        .optional()
        .or(z.literal('')),
    status: taskStatusSchema,
    priority: taskPrioritySchema,
    dueDate: z.string().optional().or(z.literal('')),
})

export type TaskFormInput = z.infer<typeof taskFormSchema>
