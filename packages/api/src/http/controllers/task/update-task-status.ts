import { TaskParams } from '@/http/schemas/task/task-params.js'
import { UpdateTaskStatusInput } from '@/http/schemas/task/update-task-status.js'
import { updateTaskStatusService } from '@/services/task/update-task-status.js'
import { FastifyReply, FastifyRequest } from 'fastify'

export async function updateTaskStatusController(
    request: FastifyRequest<{ Params: TaskParams; Body: UpdateTaskStatusInput }>,
    reply: FastifyReply,
) {
    const taskId = request.params.id
    const userId = request.user.id
    const { status } = request.body

    const task = await updateTaskStatusService(userId, taskId, status)

    return reply.status(200).send({ task })
}
