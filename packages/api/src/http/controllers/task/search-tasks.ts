import { SearchTasksQuery } from '@/http/schemas/task/search-tasks.js'
import { searchTasksService } from '@/services/task/search-tasks.js'
import { FastifyReply, FastifyRequest } from 'fastify'

export async function searchTasksController(
    request: FastifyRequest<{ Querystring: SearchTasksQuery }>,
    reply: FastifyReply,
) {
    const userId = request.user.id

    const result = await searchTasksService(userId, request.query)

    return reply.status(200).send(result)
}
