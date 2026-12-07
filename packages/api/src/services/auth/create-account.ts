import { ConflictError } from '@/errors/index.js'
import { CreateAccountInput } from '@/http/schemas/auth/create-account.js'
import { hashPassword } from '@/lib/password.js'
import { prisma } from '@/lib/prisma.js'

export async function createAccountService(data: CreateAccountInput) {
    const userExist = await prisma.user.findUnique({
        where: {
            email: data.email,
        },
    })

    if (userExist) {
        throw new ConflictError('Email already in use')
    }

    const passwordHash = await hashPassword(data.password)

    const user = await prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            passwordHash,
        },
        select: {
            id: true,
            name: true,
            email: true,
        },
    })

    return user
}
