import { UpdateUserInput } from '@/http/schemas/user/update-user.js'
import { updateUserService } from '@/services/user/update-user.js'
import { FastifyReply, FastifyRequest } from 'fastify'

export async function updateUserController(
    request: FastifyRequest<{ Body: UpdateUserInput }>,
    reply: FastifyReply,
) {
    const userId = request.user.id
    const data = request.body

    const user = await updateUserService(userId, data)

    return reply.status(200).send({ user })
}
