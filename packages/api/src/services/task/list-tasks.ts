import { Prisma } from '@/generated/prisma/client.js'
import { ListTasksQuery } from '@/http/schemas/task/list-tasks.js'
import { prisma } from '@/lib/prisma.js'
import { serializeTask } from '@/lib/serialize.js'

export async function listTasksService(userId: string, query: ListTasksQuery) {
    const { page, limit, status, priority, search } = query
    const skip = (page - 1) * limit

    const where: Prisma.TaskWhereInput = {
        userId,
        ...(status && { status }),
        ...(priority && { priority }),
        ...(search && {
            OR: [
                { title: { contains: search, mode: 'insensitive' } },
                { description: { contains: search, mode: 'insensitive' } },
            ],
        }),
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
