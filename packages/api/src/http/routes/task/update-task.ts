import { updateTaskController } from '@/http/controllers/task/update-task.js'
import { errorResponseSchema } from '@/http/schemas/error-response-schema.js'
import { taskParamsSchema } from '@/http/schemas/task/task-params.js'
import { updateTaskResponseSchema, updateTaskSchema } from '@/http/schemas/task/update-task.js'
import { FastifyInstance } from 'fastify'
import { ZodTypeProvider } from 'fastify-type-provider-zod'

export async function updateTaskRoute(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().patch(
        '/:id',
        {
            onRequest: [app.authenticate],
            config: {
                rateLimit: {
                    max: 60,
                    timeWindow: '1 minute',
                },
            },
            schema: {
                tags: ['Task'],
                summary: 'Update a task',
                description:
                    'Updates one or more fields of an existing task owned by the authenticated user.',
                security: [
                    {
                        cookieAuth: [],
                    },
                ],
                params: taskParamsSchema,
                body: updateTaskSchema,
                response: {
                    200: updateTaskResponseSchema,
                    400: errorResponseSchema,
                    401: errorResponseSchema,
                    404: errorResponseSchema,
                    429: errorResponseSchema,
                    500: errorResponseSchema,
                },
            },
        },
        updateTaskController,
    )
}
