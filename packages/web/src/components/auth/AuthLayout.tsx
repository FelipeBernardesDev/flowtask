import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface AuthLayoutProps {
    title: string
    description: string
    children: ReactNode
}

export function AuthLayout({ title, description, children }: AuthLayoutProps) {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-foreground">
            <div className="mb-6 text-center">
                <Link
                    to="/"
                    className="text-2xl font-bold tracking-tight transition-opacity hover:opacity-80"
                >
                    Flowtask
                </Link>
            </div>

            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>{title}</CardTitle>
                    <CardDescription>{description}</CardDescription>
                </CardHeader>
                <CardContent>{children}</CardContent>
            </Card>
        </main>
    )
}
