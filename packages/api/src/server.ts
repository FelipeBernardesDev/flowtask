import { buildApp } from '@/app.js'
import { env } from '@/config/env.js'

async function start() {
    const app = buildApp()

    const shutdown = async (signal: string) => {
        app.log.info(`Received ${signal}, shutting down gracefully...`)
        await app.close()
        process.exit(0)
    }

    process.on('SIGINT', () => void shutdown('SIGINT'))
    process.on('SIGTERM', () => void shutdown('SIGTERM'))

    try {
        await app.listen({
            port: env.PORT,
            host: env.HOST,
        })
        console.log(`🚀 HTTP server running on http://${env.HOST}:${env.PORT}`)
    } catch (err) {
        app.log.error(err)
        process.exit(1)
    }
}

start()
