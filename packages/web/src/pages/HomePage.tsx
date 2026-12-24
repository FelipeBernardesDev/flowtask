import { Link } from 'react-router'
import { buttonVariants } from '@/components/ui/button'

export function HomePage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-foreground">
            <div className="flex max-w-md flex-col items-center gap-6 text-center">
                <div className="space-y-2">
                    <h1 className="text-4xl font-bold tracking-tight">Flowtask</h1>
                    <p className="text-muted-foreground">
                        Organize suas tarefas de forma simples e rápida.
                    </p>
                </div>

                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                    <Link to="/login" className={buttonVariants({ size: 'lg' })}>
                        Entrar
                    </Link>
                    <Link
                        to="/register"
                        className={buttonVariants({ variant: 'outline', size: 'lg' })}
                    >
                        Criar conta
                    </Link>
                </div>
            </div>
        </main>
    )
}
