import { env } from '@/config/env.js'
import { LoginInput } from '@/http/schemas/auth/login.js'
import { loginService } from '@/services/auth/login.js'
import { FastifyReply, FastifyRequest } from 'fastify'

export async function loginController(
    request: FastifyRequest<{ Body: LoginInput }>,
    reply: FastifyReply,
) {
    const data = request.body

    const user = await loginService(data)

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
        .status(200)
        .send({
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            },
        })
}
