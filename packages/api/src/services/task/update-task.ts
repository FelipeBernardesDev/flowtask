import { NotFoundError } from '@/errors/index.js'
import { UpdateTaskInput } from '@/http/schemas/task/update-task.js'
import { prisma } from '@/lib/prisma.js'
import { serializeTask } from '@/lib/serialize.js'

export async function updateTaskService(userId: string, taskId: string, data: UpdateTaskInput) {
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
            ...(data.title !== undefined && { title: data.title }),
            ...(data.description !== undefined && { description: data.description }),
            ...(data.status !== undefined && { status: data.status }),
            ...(data.priority !== undefined && { priority: data.priority }),
            ...(data.dueDate !== undefined && {
                dueDate: data.dueDate ? new Date(data.dueDate) : null,
            }),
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
