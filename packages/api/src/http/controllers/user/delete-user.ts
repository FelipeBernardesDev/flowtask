import { env } from '@/config/env.js'
import { deleteUserService } from '@/services/user/delete-user.js'
import { FastifyReply, FastifyRequest } from 'fastify'

export async function deleteUserController(request: FastifyRequest, reply: FastifyReply) {
    const userId = request.user.id

    await deleteUserService(userId)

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
