import { deleteUserController } from '@/http/controllers/user/delete-user.js'
import { errorResponseSchema } from '@/http/schemas/error-response-schema.js'
import { FastifyInstance } from 'fastify'
import { ZodTypeProvider } from 'fastify-type-provider-zod'
import { z } from 'zod'

export async function deleteUserRoute(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().delete(
        '',
        {
            onRequest: [app.authenticate],
            config: {
                rateLimit: {
                    max: 10,
                    timeWindow: '1 minute',
                },
            },
            schema: {
                tags: ['User'],
                summary: 'Delete current user',
                description:
                    'Deletes the authenticated user profile and all associated tasks, and clears the access token cookie.',
                security: [
                    {
                        cookieAuth: [],
                    },
                ],
                response: {
                    204: z.null(),
                    401: errorResponseSchema,
                    404: errorResponseSchema,
                    429: errorResponseSchema,
                    500: errorResponseSchema,
                },
            },
        },
        deleteUserController,
    )
}
