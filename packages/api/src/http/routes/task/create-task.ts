import { createTaskController } from '@/http/controllers/task/create-task.js'
import { errorResponseSchema } from '@/http/schemas/error-response-schema.js'
import { createTaskResponseSchema, createTaskSchema } from '@/http/schemas/task/create-task.js'
import { FastifyInstance } from 'fastify'
import { ZodTypeProvider } from 'fastify-type-provider-zod'

export async function createTaskRoute(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().post(
        '/create',
        {
            onRequest: [app.authenticate],
            schema: {
                tags: ['Task'],
                summary: 'Create a new task',
                description:
                    'Creates a new task for the authenticated user with optional description, status, priority, and due date.',
                security: [
                    {
                        cookieAuth: [],
                    },
                ],
                body: createTaskSchema,
                response: {
                    201: createTaskResponseSchema,
                    400: errorResponseSchema,
                    401: errorResponseSchema,
                    429: errorResponseSchema,
                    500: errorResponseSchema,
                },
            },
        },
        createTaskController,
    )
}
