import { searchTasksController } from '@/http/controllers/task/search-tasks.js'
import { errorResponseSchema } from '@/http/schemas/error-response-schema.js'
import {
    searchTasksQuerySchema,
    searchTasksResponseSchema,
} from '@/http/schemas/task/search-tasks.js'
import { FastifyInstance } from 'fastify'
import { ZodTypeProvider } from 'fastify-type-provider-zod'

export async function searchTasksRoute(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().get(
        '/search',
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
                summary: 'Search tasks',
                description:
                    'Searches tasks for the authenticated user by title or description with pagination.',
                security: [
                    {
                        cookieAuth: [],
                    },
                ],
                querystring: searchTasksQuerySchema,
                response: {
                    200: searchTasksResponseSchema,
                    400: errorResponseSchema,
                    401: errorResponseSchema,
                    429: errorResponseSchema,
                    500: errorResponseSchema,
                },
            },
        },
        searchTasksController,
    )
}
