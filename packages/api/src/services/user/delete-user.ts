import { NotFoundError } from '@/errors/index.js'
import { prisma } from '@/lib/prisma.js'

export async function deleteUserService(userId: string) {
    const { count } = await prisma.user.deleteMany({
        where: {
            id: userId,
        },
    })

    if (count === 0) {
        throw new NotFoundError('User not found')
    }
}
