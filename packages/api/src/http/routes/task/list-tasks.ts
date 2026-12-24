import { listTasksController } from '@/http/controllers/task/list-tasks.js'
import { errorResponseSchema } from '@/http/schemas/error-response-schema.js'
import { listTasksQuerySchema, listTasksResponseSchema } from '@/http/schemas/task/list-tasks.js'
import { FastifyInstance } from 'fastify'
import { ZodTypeProvider } from 'fastify-type-provider-zod'

export async function listTasksRoute(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().get(
        '',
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
                summary: 'List tasks',
                description:
                    'Lists tasks for the authenticated user with pagination and optional status, priority, and search filters.',
                security: [
                    {
                        cookieAuth: [],
                    },
                ],
                querystring: listTasksQuerySchema,
                response: {
                    200: listTasksResponseSchema,
                    400: errorResponseSchema,
                    401: errorResponseSchema,
                    429: errorResponseSchema,
                    500: errorResponseSchema,
                },
            },
        },
        listTasksController,
    )
}
