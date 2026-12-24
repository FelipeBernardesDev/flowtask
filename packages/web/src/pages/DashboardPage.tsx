import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { LogOut, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import {
    TASK_PRIORITY_LABELS,
    TASK_STATUS_LABELS,
    TaskPriorityBadge,
    TaskStatusBadge,
} from '@/components/task/TaskBadges'
import { TaskFormDialog } from '@/components/task/TaskFormDialog'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/contexts/AuthContext'
import { ApiError } from '@/lib/api'
import {
    deleteTaskService,
    listTasksService,
    updateTaskStatusService,
} from '@/services/task'
import type { Task, TaskPriority, TaskStatus, TasksMeta } from '@/types/task'

export function DashboardPage() {
    const navigate = useNavigate()
    const { user, logout } = useAuth()

    const [tasks, setTasks] = useState<Task[]>([])
    const [meta, setMeta] = useState<TasksMeta>({ page: 1, limit: 10, total: 0, totalPages: 0 })
    const [isLoading, setIsLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState<string | null>(null)

    const [page, setPage] = useState(1)
    const [searchInput, setSearchInput] = useState('')
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState<TaskStatus | ''>('')
    const [priorityFilter, setPriorityFilter] = useState<TaskPriority | ''>('')

    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [editingTask, setEditingTask] = useState<Task | null>(null)

    const fetchTasks = useCallback(async () => {
        setIsLoading(true)
        setErrorMessage(null)

        try {
            const response = await listTasksService({
                page,
                limit: 10,
                ...(statusFilter && { status: statusFilter }),
                ...(priorityFilter && { priority: priorityFilter }),
                ...(search && { search }),
            })
            setTasks(response.tasks)
            setMeta(response.meta)
        } catch (error) {
            if (error instanceof ApiError) {
                setErrorMessage(error.message)
            } else {
                setErrorMessage('Não foi possível carregar as tarefas.')
            }
        } finally {
            setIsLoading(false)
        }
    }, [page, statusFilter, priorityFilter, search])

    useEffect(() => {
        void fetchTasks()
    }, [fetchTasks])

    function handleSearchSubmit(event: React.FormEvent) {
        event.preventDefault()
        setPage(1)
        setSearch(searchInput.trim())
    }

    async function handleStatusChange(taskId: string, newStatus: TaskStatus) {
        try {
            const { task: updatedTask } = await updateTaskStatusService(taskId, newStatus)
            setTasks((prev) => prev.map((item) => (item.id === taskId ? updatedTask : item)))
        } catch (error) {
            if (error instanceof ApiError) {
                setErrorMessage(error.message)
            }
        }
    }

    async function handleDelete(taskId: string) {
        try {
            await deleteTaskService(taskId)
            await fetchTasks()
        } catch (error) {
            if (error instanceof ApiError) {
                setErrorMessage(error.message)
            }
        }
    }

    async function handleLogout() {
        await logout()
        navigate('/login', { replace: true })
    }

    function openCreateDialog() {
        setEditingTask(null)
        setIsDialogOpen(true)
    }

    function openEditDialog(task: Task) {
        setEditingTask(task)
        setIsDialogOpen(true)
    }

    return (
        <div className="min-h-screen bg-background text-foreground">
            <header className="border-b border-border bg-card">
                <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
                    <div>
                        <h1 className="text-xl font-bold tracking-tight">Flowtask</h1>
                        <p className="text-xs text-muted-foreground">
                            Olá, {user?.name} ({user?.email})
                        </p>
                    </div>
                    <Button variant="outline" size="sm" onClick={handleLogout}>
                        <LogOut />
                        Sair
                    </Button>
                </div>
            </header>

            <main className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-2xl font-semibold tracking-tight">Suas tarefas</h2>
                        <p className="text-sm text-muted-foreground">
                            {meta.total === 1
                                ? '1 tarefa encontrada'
                                : `${meta.total} tarefas encontradas`}
                        </p>
                    </div>

                    <Button onClick={openCreateDialog}>
                        <Plus />
                        Nova tarefa
                    </Button>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                    <form onSubmit={handleSearchSubmit} className="flex flex-1 gap-2">
                        <Input
                            placeholder="Buscar por título ou descrição..."
                            value={searchInput}
                            onChange={(event) => setSearchInput(event.target.value)}
                        />
                        <Button type="submit" variant="secondary">
                            <Search />
                            Buscar
                        </Button>
                    </form>

                    <select
                        aria-label="Filtrar por status"
                        value={statusFilter}
                        onChange={(event) => {
                            setPage(1)
                            setStatusFilter(event.target.value as TaskStatus | '')
                        }}
                        className="h-8 rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                        <option value="">Todos os status</option>
                        {(Object.keys(TASK_STATUS_LABELS) as TaskStatus[]).map((status) => (
                            <option key={status} value={status}>
                                {TASK_STATUS_LABELS[status]}
                            </option>
                        ))}
                    </select>

                    <select
                        aria-label="Filtrar por prioridade"
                        value={priorityFilter}
                        onChange={(event) => {
                            setPage(1)
                            setPriorityFilter(event.target.value as TaskPriority | '')
                        }}
                        className="h-8 rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                        <option value="">Todas as prioridades</option>
                        {(Object.keys(TASK_PRIORITY_LABELS) as TaskPriority[]).map((priority) => (
                            <option key={priority} value={priority}>
                                {TASK_PRIORITY_LABELS[priority]}
                            </option>
                        ))}
                    </select>
                </div>

                {errorMessage && (
                    <div
                        role="alert"
                        className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
                    >
                        {errorMessage}
                    </div>
                )}

                {isLoading ? (
                    <div className="py-12 text-center text-sm text-muted-foreground">
                        Carregando tarefas...
                    </div>
                ) : tasks.length === 0 ? (
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center gap-3 py-12 text-center">
                            <p className="text-sm text-muted-foreground">
                                Nenhuma tarefa encontrada.
                            </p>
                            <Button variant="outline" onClick={openCreateDialog}>
                                <Plus />
                                Criar primeira tarefa
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-3">
                        {tasks.map((task) => (
                            <Card key={task.id} size="sm">
                                <CardHeader className="flex flex-row items-start justify-between gap-4">
                                    <div className="space-y-1">
                                        <CardTitle>{task.title}</CardTitle>
                                        {task.description && (
                                            <CardDescription>{task.description}</CardDescription>
                                        )}
                                    </div>

                                    <div className="flex items-center gap-1">
                                        <Button
                                            variant="ghost"
                                            size="icon-sm"
                                            aria-label="Editar tarefa"
                                            onClick={() => openEditDialog(task)}
                                        >
                                            <Pencil />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon-sm"
                                            aria-label="Excluir tarefa"
                                            onClick={() => void handleDelete(task.id)}
                                        >
                                            <Trash2 />
                                        </Button>
                                    </div>
                                </CardHeader>

                                <CardContent className="flex flex-wrap items-center justify-between gap-3">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <TaskStatusBadge status={task.status} />
                                        <TaskPriorityBadge priority={task.priority} />
                                        {task.dueDate && (
                                            <span className="text-xs text-muted-foreground">
                                                Prazo:{' '}
                                                {new Date(task.dueDate).toLocaleDateString('pt-BR')}
                                            </span>
                                        )}
                                    </div>

                                    <select
                                        aria-label={`Alterar status de ${task.title}`}
                                        value={task.status}
                                        onChange={(event) =>
                                            void handleStatusChange(
                                                task.id,
                                                event.target.value as TaskStatus,
                                            )
                                        }
                                        className="h-7 rounded-md border border-input bg-background px-2 text-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                                    >
                                        {(Object.keys(TASK_STATUS_LABELS) as TaskStatus[]).map(
                                            (status) => (
                                                <option key={status} value={status}>
                                                    {TASK_STATUS_LABELS[status]}
                                                </option>
                                            ),
                                        )}
                                    </select>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}

                {meta.totalPages > 1 && (
                    <div className="flex items-center justify-between pt-2">
                        <Button
                            variant="outline"
                            size="sm"
                            disabled={page <= 1}
                            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                        >
                            Anterior
                        </Button>
                        <span className="text-sm text-muted-foreground">
                            Página {meta.page} de {meta.totalPages}
                        </span>
                        <Button
                            variant="outline"
                            size="sm"
                            disabled={page >= meta.totalPages}
                            onClick={() => setPage((prev) => prev + 1)}
                        >
                            Próxima
                        </Button>
                    </div>
                )}
            </main>

            <TaskFormDialog
                open={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                task={editingTask}
                onSuccess={() => void fetchTasks()}
            />
        </div>
    )
}
