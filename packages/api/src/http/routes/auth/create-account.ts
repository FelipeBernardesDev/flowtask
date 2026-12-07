import { createAccountController } from '@/http/controllers/auth/create-account.js'
import { createAccountSchema } from '@/http/schemas/auth/create-account.js'
import { errorResponseSchema } from '@/http/schemas/error-response-schema.js'
import { FastifyInstance } from 'fastify'
import { ZodTypeProvider } from 'fastify-type-provider-zod'
import { z } from 'zod'

export async function createAccountRoute(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().post(
        '/create-account',
        {
            config: {
                rateLimit: {
                    max: 5,
                    timeWindow: '1 minute',
                },
            },
            schema: {
                tags: ['Auth'],
                summary: 'Create a new account',
                description:
                    'Registers a new user account with name, email, and password, and sets an HTTP-only access token cookie.',
                body: createAccountSchema,
                response: {
                    201: z.object({
                        user: z.object({
                            id: z.ulid(),
                            name: z.string(),
                            email: z.email(),
                        }),
                    }),
                    400: errorResponseSchema,
                    409: errorResponseSchema,
                    429: errorResponseSchema,
                    500: errorResponseSchema,
                },
            },
        },
        createAccountController,
    )
}
