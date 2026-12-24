const API_BASE_URL = import.meta.env.VITE_API_URL || '/api/v1'

export interface ApiErrorDetail {
    field: string
    message: string
}

export interface ApiErrorPayload {
    statusCode: number
    code: string
    message: string
    details?: ApiErrorDetail[]
}

export class ApiError extends Error {
    readonly statusCode: number
    readonly code: string
    readonly details?: ApiErrorDetail[]

    constructor(payload: ApiErrorPayload) {
        super(payload.message)
        this.name = 'ApiError'
        this.statusCode = payload.statusCode
        this.code = payload.code
        this.details = payload.details
    }
}

type RequestOptions = Omit<RequestInit, 'body'> & {
    body?: unknown
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const { body, headers, ...rest } = options

    const response = await fetch(`${API_BASE_URL}${path}`, {
        credentials: 'include',
        headers: {
            ...(body !== undefined && { 'Content-Type': 'application/json' }),
            ...headers,
        },
        ...(body !== undefined && { body: JSON.stringify(body) }),
        ...rest,
    })

    if (response.status === 204) {
        return undefined as T
    }

    const data = await response.json().catch(() => null)

    if (!response.ok) {
        const errorPayload: ApiErrorPayload = data ?? {
            statusCode: response.status,
            code: 'UNKNOWN_ERROR',
            message: 'An unexpected error occurred',
        }
        throw new ApiError(errorPayload)
    }

    return data as T
}
