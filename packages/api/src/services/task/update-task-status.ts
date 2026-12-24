import { NotFoundError } from '@/errors/index.js'
import { TaskStatus } from '@/http/schemas/task/task-status.js'
import { prisma } from '@/lib/prisma.js'
import { serializeTask } from '@/lib/serialize.js'

export async function updateTaskStatusService(
    userId: string,
    taskId: string,
    status: TaskStatus,
) {
    const existingTask = await prisma.task.findUnique({
        where: {
            id: taskId,
            userId,
        },
        select: {
            id: true,
        },
    })

    if (!existingTask) {
        throw new NotFoundError('Task not found')
    }

    const task = await prisma.task.update({
        where: {
            id: taskId,
            userId,
        },
        data: {
            status,
        },
        select: {
            id: true,
            title: true,
            description: true,
            status: true,
            priority: true,
            dueDate: true,
            createdAt: true,
            updatedAt: true,
        },
    })

    return serializeTask(task)
}
