import { loginController } from '@/http/controllers/auth/login.js'
import { loginSchema } from '@/http/schemas/auth/login.js'
import { errorResponseSchema } from '@/http/schemas/error-response-schema.js'
import { FastifyInstance } from 'fastify'
import { ZodTypeProvider } from 'fastify-type-provider-zod'
import { z } from 'zod'

export async function loginRoute(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().post(
        '/login',
        {
            config: {
                rateLimit: {
                    max: 5,
                    timeWindow: '1 minute',
                },
            },
            schema: {
                tags: ['Auth'],
                summary: 'Authenticate user',
                description:
                    'Authenticates a user with email and password, returning user details and setting an HTTP-only access token cookie.',
                body: loginSchema,
                response: {
                    200: z.object({
                        user: z.object({
                            id: z.ulid(),
                            name: z.string(),
                            email: z.email(),
                        }),
                    }),
                    400: errorResponseSchema,
                    401: errorResponseSchema,
                    429: errorResponseSchema,
                    500: errorResponseSchema,
                },
            },
        },
        loginController,
    )
}
