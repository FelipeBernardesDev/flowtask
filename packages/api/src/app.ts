import { existsSync } from 'node:fs'
import path from 'node:path'
import { fastify } from 'fastify'
import { fastifyCookie } from '@fastify/cookie'
import { fastifyStatic } from '@fastify/static'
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
import { env } from './config/env.js'
import { errorHandler } from './http/error-handler.js'
import { routes } from './http/routes/index.js'
import authPlugin from './plugins/auth.js'

export function buildApp() {
    const app = fastify({
        logger: env.NODE_ENV !== 'test',
    }).withTypeProvider<ZodTypeProvider>()

    app.setValidatorCompiler(validatorCompiler)
    app.setSerializerCompiler(serializerCompiler)

    app.setErrorHandler(errorHandler)

    app.register(fastifyCors, {
        origin: env.CORS_ORIGIN.includes('*') ? true : env.CORS_ORIGIN,
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
        credentials: true,
    })

    app.register(fastifyHelmet, {
        contentSecurityPolicy: false,
    })

    app.register(fastifyRateLimit, {
        max: env.RATE_LIMIT_MAX,
        timeWindow: '1 minute',
    })

    app.register(fastifyCookie, {
        secret: env.COOKIE_SECRET,
    })

    app.register(authPlugin)

    app.register(fastifySwagger, {
        openapi: {
            info: {
                title: 'Flowtask API',
                description: 'Flowtask API documentation',
                version: '1.0.0',
            },
            components: {
                securitySchemes: {
                    cookieAuth: {
                        type: 'apiKey',
                        in: 'cookie',
                        name: 'access_token',
                    },
                },
            },
        },
        transform: jsonSchemaTransform,
    })

    app.register(fastifyApiReference, {
        routePrefix: '/docs',
    })

    app.register(routes, {
        prefix: '/api/v1',
    })

    const webDistPath = path.resolve(import.meta.dirname, '../../web/dist')

    if (existsSync(webDistPath)) {
        app.register(fastifyStatic, {
            root: webDistPath,
            prefix: '/',
            wildcard: false,
        })

        app.setNotFoundHandler((request, reply) => {
            if (request.url.startsWith('/api/') || request.url.startsWith('/docs')) {
                return reply.status(404).send({
                    statusCode: 404,
                    code: 'NOT_FOUND',
                    message: 'Route not found',
                })
            }

            return reply.sendFile('index.html')
        })
    }

    return app
}
