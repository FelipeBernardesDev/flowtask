import { apiRequest } from '@/lib/api'
import type {
    ListTasksParams,
    TaskPriority,
    TaskResponse,
    TasksListResponse,
    TaskStatus,
} from '@/types/task'

export interface TaskPayload {
    title: string
    description?: string | null
    status?: TaskStatus
    priority?: TaskPriority
    dueDate?: string | null
}

export function listTasksService(params: ListTasksParams = {}) {
    const searchParams = new URLSearchParams()

    if (params.page) searchParams.set('page', String(params.page))
    if (params.limit) searchParams.set('limit', String(params.limit))
    if (params.status) searchParams.set('status', params.status)
    if (params.priority) searchParams.set('priority', params.priority)
    if (params.search?.trim()) searchParams.set('search', params.search.trim())

    const query = searchParams.toString()
    return apiRequest<TasksListResponse>(`/task${query ? `?${query}` : ''}`)
}

export function createTaskService(data: TaskPayload) {
    return apiRequest<TaskResponse>('/task', {
        method: 'POST',
        body: data,
    })
}

export function updateTaskService(taskId: string, data: Partial<TaskPayload>) {
    return apiRequest<TaskResponse>(`/task/${taskId}`, {
        method: 'PATCH',
        body: data,
    })
}

export function updateTaskStatusService(taskId: string, status: TaskStatus) {
    return apiRequest<TaskResponse>(`/task/${taskId}/status`, {
        method: 'PATCH',
        body: { status },
    })
}

export function deleteTaskService(taskId: string) {
    return apiRequest<void>(`/task/${taskId}`, {
        method: 'DELETE',
    })
}
