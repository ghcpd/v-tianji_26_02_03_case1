/**
 * Public API for task CRUD. Stable surface for external integrations.
 * @stable
 */

export interface TaskV1 {
  id: string
  title: string
  status: 'backlog' | 'doing' | 'done'
  updatedAt: number
}

const STORAGE_KEY = 'task-board-v1'

let listeners: Array<() => void> = []
let cache: TaskV1[] | null = null

function read(): TaskV1[] {
  if (cache) return cache
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    cache = raw ? JSON.parse(raw) : []
  } catch {
    cache = []
  }
  return cache
}

function emit() {
  cache = null
  listeners.forEach((f) => f())
}

export function subscribeV1(fn: () => void): () => void {
  listeners.push(fn)
  return () => { listeners = listeners.filter((l) => l !== fn) }
}

export function getTasksV1(): TaskV1[] {
  return read().slice()
}

export function addTaskV1(title: string): TaskV1 {
  const task: TaskV1 = {
    id: `v1-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    title,
    status: 'backlog',
    updatedAt: Date.now(),
  }
  const next = [...read(), task]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  emit()
  return task
}

export function updateTaskV1(id: string, patch: Partial<Pick<TaskV1, 'title' | 'status'>>): TaskV1 | null {
  const list = read()
  const i = list.findIndex((t) => t.id === id)
  if (i < 0) return null
  list[i] = { ...list[i], ...patch, updatedAt: Date.now() }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  emit()
  return list[i]
}

export function deleteTaskV1(id: string): boolean {
  const list = read().filter((t) => t.id !== id)
  if (list.length === read().length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  emit()
  return true
}
