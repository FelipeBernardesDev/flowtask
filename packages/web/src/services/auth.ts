import { apiRequest } from '@/lib/api'
import type { LoginInput, RegisterInput } from '@/schemas/auth'
import type { AuthResponse } from '@/types/auth'

export function loginService(data: LoginInput) {
    return apiRequest<AuthResponse>('/auth/login', {
        method: 'POST',
        body: data,
    })
}

export function registerService(data: RegisterInput) {
    return apiRequest<AuthResponse>('/auth/create-account', {
        method: 'POST',
        body: data,
    })
}

export function logoutService() {
    return apiRequest<void>('/auth/logout', {
        method: 'POST',
    })
}

export function getCurrentUserService() {
    return apiRequest<AuthResponse>('/user')
}
