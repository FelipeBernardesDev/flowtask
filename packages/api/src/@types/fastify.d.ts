import type { FastifyRequest } from 'fastify'

declare module '@fastify/jwt' {
    interface FastifyJWT {
        payload: {
            sub: string
        }

        user: {
            id: string
        }
    }
}

declare module 'fastify' {
    interface FastifyInstance {
        authenticate: (request: FastifyRequest) => Promise<void>
    }
}
