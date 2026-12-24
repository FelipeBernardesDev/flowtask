import { getUserService } from '@/services/user/get-user.js'
import { FastifyReply, FastifyRequest } from 'fastify'

export async function getUserController(request: FastifyRequest, reply: FastifyReply) {
    const userId = request.user.id

    const user = await getUserService(userId)

    return reply.status(200).send({ user })
}
