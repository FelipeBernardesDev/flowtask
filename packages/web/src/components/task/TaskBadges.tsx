import { Badge } from '@/components/ui/badge'
import type { TaskPriority, TaskStatus } from '@/types/task'

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
    TODO: 'A fazer',
    IN_PROGRESS: 'Em andamento',
    COMPLETED: 'Concluída',
    CANCELED: 'Cancelada',
}

export const TASK_PRIORITY_LABELS: Record<TaskPriority, string> = {
    LOW: 'Baixa',
    MEDIUM: 'Média',
    HIGH: 'Alta',
}

const STATUS_VARIANTS: Record<TaskStatus, 'secondary' | 'default' | 'outline' | 'destructive'> = {
    TODO: 'secondary',
    IN_PROGRESS: 'default',
    COMPLETED: 'outline',
    CANCELED: 'destructive',
}

const PRIORITY_VARIANTS: Record<TaskPriority, 'secondary' | 'outline' | 'destructive'> = {
    LOW: 'outline',
    MEDIUM: 'secondary',
    HIGH: 'destructive',
}

export function TaskStatusBadge({ status }: { status: TaskStatus }) {
    return <Badge variant={STATUS_VARIANTS[status]}>{TASK_STATUS_LABELS[status]}</Badge>
}

export function TaskPriorityBadge({ priority }: { priority: TaskPriority }) {
    return (
        <Badge variant={PRIORITY_VARIANTS[priority]}>
            Prioridade: {TASK_PRIORITY_LABELS[priority]}
        </Badge>
    )
}
