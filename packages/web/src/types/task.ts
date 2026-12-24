export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELED'
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH'

export interface Task {
    id: string
    title: string
    description: string | null
    status: TaskStatus
    priority: TaskPriority
    dueDate: string | null
    createdAt: string
    updatedAt: string
}

export interface TasksMeta {
    page: number
    limit: number
    total: number
    totalPages: number
}

export interface TasksListResponse {
    tasks: Task[]
    meta: TasksMeta
}

export interface TaskResponse {
    task: Task
}

export interface ListTasksParams {
    page?: number
    limit?: number
    status?: TaskStatus
    priority?: TaskPriority
    search?: string
}
