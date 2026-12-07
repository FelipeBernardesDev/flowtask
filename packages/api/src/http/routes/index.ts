import { FastifyInstance } from 'fastify'
import { healthRoute } from './health/health.js'
import { createAccountRoute } from './auth/create-account.js'
import { loginRoute } from './auth/login.js'

export async function routes(app: FastifyInstance) {
    //Health
    await app.register(healthRoute, { prefix: '/health' })
    //Auth
    await app.register(createAccountRoute, { prefix: '/auth' })
    await app.register(loginRoute, { prefix: '/auth' })
}
