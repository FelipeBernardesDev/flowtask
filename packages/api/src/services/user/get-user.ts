import { NotFoundError } from '@/errors/index.js'
import { prisma } from '@/lib/prisma.js'
import { serializeUser } from '@/lib/serialize.js'

export async function getUserService(userId: string) {
    const user = await prisma.user.findUnique({
        where: {
            id: userId,
        },
        select: {
            id: true,
            name: true,
            email: true,
            createdAt: true,
            updatedAt: true,
        },
    })

    if (!user) {
        throw new NotFoundError('User not found')
    }

    return serializeUser(user)
}
