import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router'
import { zodResolver } from '@hookform/resolvers/zod'
import { AuthLayout } from '@/components/auth/AuthLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/contexts/AuthContext'
import { ApiError } from '@/lib/api'
import { loginSchema, type LoginInput } from '@/schemas/auth'
import { loginService } from '@/services/auth'

export function LoginPage() {
    const navigate = useNavigate()
    const { setUser } = useAuth()
    const [serverError, setServerError] = useState<string | null>(null)

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginInput>({
        resolver: zodResolver(loginSchema),
    })

    async function onSubmit(data: LoginInput) {
        setServerError(null)

        try {
            const { user } = await loginService(data)
            setUser(user)
            navigate('/dashboard', { replace: true })
        } catch (error) {
            if (error instanceof ApiError) {
                setServerError(error.message)
                return
            }
            setServerError('Não foi possível fazer login. Tente novamente.')
        }
    }

    return (
        <AuthLayout title="Entrar" description="Acesse sua conta para gerenciar suas tarefas.">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                {serverError && (
                    <div
                        role="alert"
                        className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
                    >
                        {serverError}
                    </div>
                )}

                <div className="space-y-1.5">
                    <Label htmlFor="email">E-mail</Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="voce@exemplo.com"
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        {...register('email')}
                    />
                    {errors.email && (
                        <p className="text-xs text-destructive">{errors.email.message}</p>
                    )}
                </div>

                <div className="space-y-1.5">
                    <Label htmlFor="password">Senha</Label>
                    <Input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        autoComplete="current-password"
                        aria-invalid={Boolean(errors.password)}
                        {...register('password')}
                    />
                    {errors.password && (
                        <p className="text-xs text-destructive">{errors.password.message}</p>
                    )}
                </div>

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? 'Entrando...' : 'Entrar'}
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                    Não tem uma conta?{' '}
                    <Link to="/register" className="font-medium text-primary hover:underline">
                        Criar conta
                    </Link>
                </p>
            </form>
        </AuthLayout>
    )
}
