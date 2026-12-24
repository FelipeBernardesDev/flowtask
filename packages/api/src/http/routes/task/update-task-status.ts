import { updateTaskStatusController } from '@/http/controllers/task/update-task-status.js'
import { errorResponseSchema } from '@/http/schemas/error-response-schema.js'
import { taskParamsSchema } from '@/http/schemas/task/task-params.js'
import {
    updateTaskStatusResponseSchema,
    updateTaskStatusSchema,
} from '@/http/schemas/task/update-task-status.js'
import { FastifyInstance } from 'fastify'
import { ZodTypeProvider } from 'fastify-type-provider-zod'

export async function updateTaskStatusRoute(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().patch(
        '/:id/status',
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
                summary: 'Update task status',
                description: 'Updates the status of an existing task owned by the authenticated user.',
                security: [
                    {
                        cookieAuth: [],
                    },
                ],
                params: taskParamsSchema,
                body: updateTaskStatusSchema,
                response: {
                    200: updateTaskStatusResponseSchema,
                    400: errorResponseSchema,
                    401: errorResponseSchema,
                    404: errorResponseSchema,
                    429: errorResponseSchema,
                    500: errorResponseSchema,
                },
            },
        },
        updateTaskStatusController,
    )
}
