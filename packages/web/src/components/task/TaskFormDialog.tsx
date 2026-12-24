import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { TASK_PRIORITY_LABELS, TASK_STATUS_LABELS } from '@/components/task/TaskBadges'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ApiError } from '@/lib/api'
import { taskFormSchema, type TaskFormInput } from '@/schemas/task'
import { createTaskService, updateTaskService } from '@/services/task'
import type { Task, TaskPriority, TaskStatus } from '@/types/task'

interface TaskFormDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    task: Task | null
    onSuccess: () => void
}

function toDateInputValue(isoDate: string | null) {
    if (!isoDate) return ''
    return isoDate.slice(0, 10)
}

export function TaskFormDialog({ open, onOpenChange, task, onSuccess }: TaskFormDialogProps) {
    const isEditing = Boolean(task)
    const [serverError, setServerError] = useState<string | null>(null)

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<TaskFormInput>({
        resolver: zodResolver(taskFormSchema),
        defaultValues: {
            title: '',
            description: '',
            status: 'TODO',
            priority: 'MEDIUM',
            dueDate: '',
        },
    })

    useEffect(() => {
        if (!open) return
        setServerError(null)
        reset({
            title: task?.title ?? '',
            description: task?.description ?? '',
            status: task?.status ?? 'TODO',
            priority: task?.priority ?? 'MEDIUM',
            dueDate: toDateInputValue(task?.dueDate ?? null),
        })
    }, [open, task, reset])

    async function onSubmit(data: TaskFormInput) {
        setServerError(null)

        const payload = {
            title: data.title,
            description: data.description?.trim() ? data.description.trim() : null,
            status: data.status,
            priority: data.priority,
            dueDate: data.dueDate ? new Date(`${data.dueDate}T12:00:00.000Z`).toISOString() : null,
        }

        try {
            if (task) {
                await updateTaskService(task.id, payload)
            } else {
                await createTaskService(payload)
            }
            onOpenChange(false)
            onSuccess()
        } catch (error) {
            if (error instanceof ApiError) {
                setServerError(error.message)
                return
            }
            setServerError('Não foi possível salvar a tarefa. Tente novamente.')
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>{isEditing ? 'Editar tarefa' : 'Nova tarefa'}</DialogTitle>
                    <DialogDescription>
                        {isEditing
                            ? 'Atualize as informações da sua tarefa.'
                            : 'Preencha os detalhes para criar uma nova tarefa.'}
                    </DialogDescription>
                </DialogHeader>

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
                        <Label htmlFor="task-title">Título</Label>
                        <Input
                            id="task-title"
                            placeholder="Ex.: Finalizar relatório"
                            aria-invalid={Boolean(errors.title)}
                            {...register('title')}
                        />
                        {errors.title && (
                            <p className="text-xs text-destructive">{errors.title.message}</p>
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="task-description">Descrição</Label>
                        <textarea
                            id="task-description"
                            rows={3}
                            placeholder="Detalhes opcionais da tarefa..."
                            className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                            {...register('description')}
                        />
                        {errors.description && (
                            <p className="text-xs text-destructive">{errors.description.message}</p>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                            <Label htmlFor="task-status">Status</Label>
                            <select
                                id="task-status"
                                className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                                {...register('status')}
                            >
                                {(Object.keys(TASK_STATUS_LABELS) as TaskStatus[]).map((status) => (
                                    <option key={status} value={status}>
                                        {TASK_STATUS_LABELS[status]}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="task-priority">Prioridade</Label>
                            <select
                                id="task-priority"
                                className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                                {...register('priority')}
                            >
                                {(Object.keys(TASK_PRIORITY_LABELS) as TaskPriority[]).map(
                                    (priority) => (
                                        <option key={priority} value={priority}>
                                            {TASK_PRIORITY_LABELS[priority]}
                                        </option>
                                    ),
                                )}
                            </select>
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="task-due-date">Prazo (opcional)</Label>
                        <Input id="task-due-date" type="date" {...register('dueDate')} />
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                        >
                            Cancelar
                        </Button>
                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting
                                ? 'Salvando...'
                                : isEditing
                                  ? 'Salvar alterações'
                                  : 'Criar tarefa'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
