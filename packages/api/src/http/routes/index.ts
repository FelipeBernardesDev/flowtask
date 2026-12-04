import { FastifyInstance } from 'fastify'
import { healthRoute } from './health/health.js'

export async function routes(app: FastifyInstance) {
    //Health
    await app.register(healthRoute, { prefix: '/health' })
}
