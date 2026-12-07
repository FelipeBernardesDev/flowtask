import { CreateAccountInput } from '@/http/schemas/auth/create-account.js'
import { createAccountService } from '@/services/auth/create-account.js'
import { FastifyReply, FastifyRequest } from 'fastify'

export async function createAccountController(
    request: FastifyRequest<{ Body: CreateAccountInput }>,
    reply: FastifyReply,
) {
    const data = request.body

    const user = await createAccountService(data)
}
