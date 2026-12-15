import { NotFoundError } from '@/errors/index.js'
import { prisma } from '@/lib/prisma.js'

export async function deleteTaskService(userId: string, taskId: string) {
    const { count } = await prisma.task.deleteMany({
        where: {
            id: taskId,
            userId,
        },
    })

    if (count === 0) {
        throw new NotFoundError('Task not found')
    }
}
