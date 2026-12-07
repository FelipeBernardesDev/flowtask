import type { FastifyInstance, FastifyRequest } from 'fastify'
import { fastifyJwt } from '@fastify/jwt'
import fastifyPlugin from 'fastify-plugin'
import { env } from '@/config/env.js'
import { UnauthorizedError } from '@/errors/index.js'

export default fastifyPlugin(
    async function authPlugin(app: FastifyInstance) {
        await app.register(fastifyJwt, {
            secret: env.JWT_SECRET,
            sign: {
                expiresIn: env.JWT_EXPIRES_IN_SECONDS,
            },
            cookie: {
                cookieName: 'access_token',
                signed: false,
            },
            formatUser: (payload) => ({
                id: payload.sub,
            }),
        })

        app.decorate('authenticate', async function (request: FastifyRequest) {
            try {
                await request.jwtVerify()
            } catch {
                throw new UnauthorizedError('Authentication required')
            }
        })
    },
    {
        name: 'auth',
        dependencies: ['@fastify/cookie'],
    },
)
