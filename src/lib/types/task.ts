export type TaskStatus = 'active' | 'in_progress' | 'done'

export interface Task {
  id: string
  title: string
  description: string | null
  status: TaskStatus
  priority: number | null
  dueAt: Date | null
  createAt: Date
  updateAt: Date | null
}

export type TaskGroups = Record<TaskStatus, Task[]>
