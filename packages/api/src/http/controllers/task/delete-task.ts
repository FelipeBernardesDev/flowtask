import { TaskParams } from '@/http/schemas/task/task-params.js'
import { deleteTaskService } from '@/services/task/delete-task.js'
import { FastifyReply, FastifyRequest } from 'fastify'

export async function deleteTaskController(
    request: FastifyRequest<{ Params: TaskParams }>,
    reply: FastifyReply,
) {
    const taskId = request.params.id

    const userId = request.user.id

    await deleteTaskService(userId, taskId)

    return reply.status(204).send()
}
