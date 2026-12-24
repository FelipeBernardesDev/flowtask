import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { getCurrentUserService, logoutService } from '@/services/auth'
import type { User } from '@/types/auth'

interface AuthContextValue {
    user: User | null
    isLoading: boolean
    setUser: (user: User | null) => void
    logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        let isMounted = true

        async function loadSession() {
            try {
                const { user: currentUser } = await getCurrentUserService()
                if (isMounted) {
                    setUser(currentUser)
                }
            } catch {
                if (isMounted) {
                    setUser(null)
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false)
                }
            }
        }

        void loadSession()

        return () => {
            isMounted = false
        }
    }, [])

    async function logout() {
        try {
            await logoutService()
        } finally {
            setUser(null)
        }
    }

    return (
        <AuthContext.Provider value={{ user, isLoading, setUser, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
