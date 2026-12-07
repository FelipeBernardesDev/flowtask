import { UnauthorizedError } from '@/errors/index.js'
import { LoginInput } from '@/http/schemas/auth/login.js'
import { comparePassword } from '@/lib/password.js'
import { prisma } from '@/lib/prisma.js'

export async function loginService(data: LoginInput) {
    const user = await prisma.user.findUnique({
        where: {
            email: data.email,
        },
    })

    if (!user) {
        throw new UnauthorizedError('Invalid credentials')
    }

    const passwordMatch = await comparePassword(data.password, user.passwordHash)

    if (!passwordMatch) {
        throw new UnauthorizedError('Invalid credentials')
    }

    const { passwordHash, ...safeUser } = user

    return safeUser
}
