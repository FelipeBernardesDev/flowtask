import { TaskParams } from '@/http/schemas/task/task-params.js'
import { UpdateTaskInput } from '@/http/schemas/task/update-task.js'
import { updateTaskService } from '@/services/task/update-task.js'
import { FastifyReply, FastifyRequest } from 'fastify'

export async function updateTaskController(
    request: FastifyRequest<{ Params: TaskParams; Body: UpdateTaskInput }>,
    reply: FastifyReply,
) {
    const taskId = request.params.id
    const userId = request.user.id
    const data = request.body

    const task = await updateTaskService(userId, taskId, data)

    return reply.status(200).send({ task })
}
