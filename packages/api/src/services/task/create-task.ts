import { CreateTaskInput } from '@/http/schemas/task/create-task.js'
import { prisma } from '@/lib/prisma.js'
import { serializeTask } from '@/lib/serialize.js'

export async function createTaskService(data: CreateTaskInput, userId: string) {
    const task = await prisma.task.create({
        data: {
            title: data.title,
            description: data.description,
            status: data.status,
            priority: data.priority,
            dueDate: data.dueDate ? new Date(data.dueDate) : null,
            userId,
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
