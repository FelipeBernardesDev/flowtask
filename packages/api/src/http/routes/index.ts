import { FastifyInstance } from 'fastify'
import { healthRoute } from './health/health.js'
import { createAccountRoute } from './auth/create-account.js'
import { loginRoute } from './auth/login.js'
import { logoutRoute } from './auth/logout.js'
import { createTaskRoute } from './task/create-task.js'
import { deleteTaskRoute } from './task/delete-task.js'
import { listTasksRoute } from './task/list-tasks.js'
import { searchTasksRoute } from './task/search-tasks.js'
import { updateTaskStatusRoute } from './task/update-task-status.js'
import { updateTaskRoute } from './task/update-task.js'
import { deleteUserRoute } from './user/delete-user.js'
import { getUserRoute } from './user/get-user.js'
import { updateUserRoute } from './user/update-user.js'

export async function routes(app: FastifyInstance) {
    //Health
    await app.register(healthRoute, { prefix: '/health' })
    //Auth
    await app.register(createAccountRoute, { prefix: '/auth' })
    await app.register(loginRoute, { prefix: '/auth' })
    await app.register(logoutRoute, { prefix: '/auth' })
    //User
    await app.register(getUserRoute, { prefix: '/user' })
    await app.register(updateUserRoute, { prefix: '/user' })
    await app.register(deleteUserRoute, { prefix: '/user' })
    //Task
    await app.register(createTaskRoute, { prefix: '/task' })
    await app.register(listTasksRoute, { prefix: '/task' })
    await app.register(searchTasksRoute, { prefix: '/task' })
    await app.register(updateTaskRoute, { prefix: '/task' })
    await app.register(updateTaskStatusRoute, { prefix: '/task' })
    await app.register(deleteTaskRoute, { prefix: '/task' })
}
