import { ConflictError, NotFoundError } from '@/errors/index.js'
import { UpdateUserInput } from '@/http/schemas/user/update-user.js'
import { prisma } from '@/lib/prisma.js'
import { serializeUser } from '@/lib/serialize.js'

export async function updateUserService(userId: string, data: UpdateUserInput) {
    const existingUser = await prisma.user.findUnique({
        where: {
            id: userId,
        },
        select: {
            id: true,
            email: true,
        },
    })

    if (!existingUser) {
        throw new NotFoundError('User not found')
    }

    if (data.email !== undefined && data.email !== existingUser.email) {
        const emailInUse = await prisma.user.findUnique({
            where: {
                email: data.email,
            },
            select: {
                id: true,
            },
        })

        if (emailInUse) {
            throw new ConflictError('Email already in use')
        }
    }

    const user = await prisma.user.update({
        where: {
            id: userId,
        },
        data: {
            ...(data.name !== undefined && { name: data.name }),
            ...(data.email !== undefined && { email: data.email }),
        },
        select: {
            id: true,
            name: true,
            email: true,
            createdAt: true,
            updatedAt: true,
        },
    })

    return serializeUser(user)
}
