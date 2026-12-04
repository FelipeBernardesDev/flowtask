import { fastify } from 'fastify'
import { fastifySwagger } from '@fastify/swagger'
import { fastifyCors } from '@fastify/cors'
import { fastifyHelmet } from '@fastify/helmet'
import { fastifyRateLimit } from '@fastify/rate-limit'
import fastifyApiReference from '@scalar/fastify-api-reference'
import {
    serializerCompiler,
    validatorCompiler,
    jsonSchemaTransform,
    type ZodTypeProvider,
} from 'fastify-type-provider-zod'
import { z } from 'zod'
import { env } from './config/env.js'

export function buildApp() {
    const app = fastify({
        logger: env.NODE_ENV !== 'test',
    }).withTypeProvider<ZodTypeProvider>()

    app.setValidatorCompiler(validatorCompiler)
    app.setSerializerCompiler(serializerCompiler)

    app.register(fastifyCors, {
        origin: env.CORS_ORIGIN.includes('*') ? true : env.CORS_ORIGIN,
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
        credentials: true,
    })

    app.register(fastifyHelmet, {
        contentSecurityPolicy: false,
    })

    app.register(fastifyRateLimit, {
        max: 100,
        timeWindow: '1 minute',
    })

    app.register(fastifySwagger, {
        openapi: {
            info: {
                title: 'Flowtask API',
                description: 'Flowtask API documentation',
                version: '1.0.0',
            },
        },
        transform: jsonSchemaTransform,
    })

    app.register(fastifyApiReference, {
        routePrefix: '/docs',
    })

    app.get(
        '/health',
        {
            schema: {
                tags: ['Health'],
                summary: 'Health check',
                response: {
                    200: z.object({
                        status: z.literal('ok'),
                    }),
                },
            },
        },
        async () => {
            return { status: 'ok' as const }
        },
    )

    return app
}
