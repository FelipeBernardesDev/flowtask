export function serializeUser<T extends { createdAt: Date; updatedAt: Date }>(user: T) {
    return {
        ...user,
        createdAt: user.createdAt.toISOString(),
        updatedAt: user.updatedAt.toISOString(),
    }
}

export function serializeTask<
    T extends { dueDate: Date | null; createdAt: Date; updatedAt: Date },
>(task: T) {
    return {
        ...task,
        dueDate: task.dueDate ? task.dueDate.toISOString() : null,
        createdAt: task.createdAt.toISOString(),
        updatedAt: task.updatedAt.toISOString(),
    }
}
