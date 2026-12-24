import { Prisma } from '@/generated/prisma/client.js'
import { SearchTasksQuery } from '@/http/schemas/task/search-tasks.js'
import { prisma } from '@/lib/prisma.js'
import { serializeTask } from '@/lib/serialize.js'

export async function searchTasksService(userId: string, query: SearchTasksQuery) {
    const { q, page, limit } = query
    const skip = (page - 1) * limit

    const where: Prisma.TaskWhereInput = {
        userId,
        OR: [
            { title: { contains: q, mode: 'insensitive' } },
            { description: { contains: q, mode: 'insensitive' } },
        ],
    }

    const [tasks, total] = await Promise.all([
        prisma.task.findMany({
            where,
            skip,
            take: limit,
            orderBy: {
                createdAt: 'desc',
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
        }),
        prisma.task.count({ where }),
    ])

    const totalPages = Math.ceil(total / limit)

    return {
        tasks: tasks.map(serializeTask),
        meta: {
            page,
            limit,
            total,
            totalPages,
        },
    }
}
