import 'dotenv/config'
import { z } from 'zod'

const envSchema = z.object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().int().positive().default(3333),
    HOST: z.string().default('0.0.0.0'),
    DATABASE_URL: z.url(),
    CORS_ORIGIN: z
        .string()
        .transform((value) =>
            value
                .split(',')
                .map((origin) => origin.trim())
                .filter(Boolean),
        )
        .pipe(z.array(z.union([z.literal('*'), z.url()])).min(1)),
    JWT_SECRET: z.string(),
    JWT_EXPIRES_IN_SECONDS: z.coerce.number().int().positive(),
    COOKIE_SECRET: z.string(),
    RATE_LIMIT_MAX: z.coerce.number().default(100),
})

const _env = envSchema.safeParse(process.env)

if (!_env.success) {
    console.error('❌ Invalid environment variables:', z.treeifyError(_env.error))
    throw new Error('Invalid environment variables.')
}

const env = _env.data

export { env }
