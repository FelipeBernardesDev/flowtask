import { env } from '@/config/env.js'
import { CreateAccountInput } from '@/http/schemas/auth/create-account.js'
import { createAccountService } from '@/services/auth/create-account.js'
import { FastifyReply, FastifyRequest } from 'fastify'

export async function createAccountController(
    request: FastifyRequest<{ Body: CreateAccountInput }>,
    reply: FastifyReply,
) {
    const data = request.body

    const user = await createAccountService(data)

    const accessToken = await reply.jwtSign({
        sub: user.id,
    })

    return reply
        .setCookie('access_token', accessToken, {
            path: '/',
            httpOnly: true,
            secure: env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: env.JWT_EXPIRES_IN_SECONDS,
        })
        .status(201)
        .send({
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            },
        })
}
