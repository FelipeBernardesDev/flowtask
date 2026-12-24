import { updateUserController } from '@/http/controllers/user/update-user.js'
import { errorResponseSchema } from '@/http/schemas/error-response-schema.js'
import { updateUserResponseSchema, updateUserSchema } from '@/http/schemas/user/update-user.js'
import { FastifyInstance } from 'fastify'
import { ZodTypeProvider } from 'fastify-type-provider-zod'

export async function updateUserRoute(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().patch(
        '',
        {
            onRequest: [app.authenticate],
            config: {
                rateLimit: {
                    max: 30,
                    timeWindow: '1 minute',
                },
            },
            schema: {
                tags: ['User'],
                summary: 'Update current user',
                description: 'Updates the authenticated user profile (name and/or email).',
                security: [
                    {
                        cookieAuth: [],
                    },
                ],
                body: updateUserSchema,
                response: {
                    200: updateUserResponseSchema,
                    400: errorResponseSchema,
                    401: errorResponseSchema,
                    404: errorResponseSchema,
                    409: errorResponseSchema,
                    429: errorResponseSchema,
                    500: errorResponseSchema,
                },
            },
        },
        updateUserController,
    )
}
