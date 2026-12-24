import { Button } from '@/components/ui/button'

export function App() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-6 text-foreground">
            <h1 className="text-3xl font-bold tracking-tight">Flowtask</h1>
            <p className="text-muted-foreground">Vite + React + Tailwind CSS + shadcn/ui</p>
            <Button>Get started</Button>
        </main>
    )
}

export default App
