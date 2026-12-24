import { getUserController } from '@/http/controllers/user/get-user.js'
import { errorResponseSchema } from '@/http/schemas/error-response-schema.js'
import { getUserResponseSchema } from '@/http/schemas/user/get-user.js'
import { FastifyInstance } from 'fastify'
import { ZodTypeProvider } from 'fastify-type-provider-zod'

export async function getUserRoute(app: FastifyInstance) {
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
                tags: ['User'],
                summary: 'Get current user',
                description: 'Returns the profile of the authenticated user.',
                security: [
                    {
                        cookieAuth: [],
                    },
                ],
                response: {
                    200: getUserResponseSchema,
                    401: errorResponseSchema,
                    404: errorResponseSchema,
                    429: errorResponseSchema,
                    500: errorResponseSchema,
                },
            },
        },
        getUserController,
    )
}
