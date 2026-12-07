import { compare, hash } from 'bcryptjs'

const SALT_ROUNDS = 12

export async function hashPassword(password: string): Promise<string> {
    return hash(password, SALT_ROUNDS)
}

export async function comparePassword(password: string, passwordHash: string) {
    return compare(password, passwordHash)
}
