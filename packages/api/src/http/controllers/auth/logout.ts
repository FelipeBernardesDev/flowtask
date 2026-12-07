import { env } from '@/config/env.js'
import { FastifyReply, FastifyRequest } from 'fastify'

export async function logoutController(request: FastifyRequest, reply: FastifyReply) {
    return reply
        .clearCookie('access_token', {
            path: '/',
            httpOnly: true,
            secure: env.NODE_ENV === 'production',
            sameSite: 'lax',
        })
        .status(204)
        .send()
}
