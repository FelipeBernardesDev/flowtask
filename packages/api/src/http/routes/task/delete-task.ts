import { deleteTaskController } from '@/http/controllers/task/delete-task.js'
import { errorResponseSchema } from '@/http/schemas/error-response-schema.js'
import { taskParamsSchema } from '@/http/schemas/task/task-params.js'
import { FastifyInstance } from 'fastify'
import { ZodTypeProvider } from 'fastify-type-provider-zod'
import { z } from 'zod'

export async function deleteTaskRoute(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().delete(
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
                summary: 'Delete a task',
                description: 'Deletes an existing task based on the provided ID.',
                security: [
                    {
                        cookieAuth: [],
                    },
                ],
                params: taskParamsSchema,
                response: {
                    204: z.null(),
                    400: errorResponseSchema,
                    401: errorResponseSchema,
                    404: errorResponseSchema,
                    429: errorResponseSchema,
                    500: errorResponseSchema,
                },
            },
        },
        deleteTaskController,
    )
}
