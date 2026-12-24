import { ListTasksQuery } from '@/http/schemas/task/list-tasks.js'
import { listTasksService } from '@/services/task/list-tasks.js'
import { FastifyReply, FastifyRequest } from 'fastify'

export async function listTasksController(
    request: FastifyRequest<{ Querystring: ListTasksQuery }>,
    reply: FastifyReply,
) {
    const userId = request.user.id

    const result = await listTasksService(userId, request.query)

    return reply.status(200).send(result)
}
