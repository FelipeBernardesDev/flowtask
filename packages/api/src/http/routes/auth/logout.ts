import { logoutController } from '@/http/controllers/auth/logout.js'
import { errorResponseSchema } from '@/http/schemas/error-response-schema.js'
import { FastifyInstance } from 'fastify'
import { ZodTypeProvider } from 'fastify-type-provider-zod'
import { z } from 'zod'

export async function logoutRoute(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().post(
        '/logout',
        {
            onRequest: [app.authenticate],
            schema: {
                tags: ['Auth'],
                summary: 'Logout user',
                description: 'Clears the authentication access token cookie.',
                security: [
                    {
                        cookieAuth: [],
                    },
                ],
                response: {
                    204: z.null().describe('No Content'),
                    401: errorResponseSchema,
                    429: errorResponseSchema,
                    500: errorResponseSchema,
                },
            },
        },
        logoutController,
    )
}
