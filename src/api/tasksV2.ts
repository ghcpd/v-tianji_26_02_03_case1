/**
 * Internal only. Do not rely on this module from outside the repo.
 * Faster path for UI; may change without notice.
 */

export interface TaskItem {
  id: string
  title: string
  status: 'backlog' | 'doing' | 'done'
  updatedAt: number
  sprintId?: string
}

const KEY = 'task-board-v2'

const subs = new Set<() => void>()
let state: TaskItem[] = load()

function load(): TaskItem[] {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function save() {
  localStorage.setItem(KEY, JSON.stringify(state))
  subs.forEach((f) => f())
}

export function getTasks(): TaskItem[] {
  return state
}

export function addTask(title: string, sprintId?: string): TaskItem {
  const task: TaskItem = {
    id: `t-${Date.now()}`,
    title,
    status: 'backlog',
    updatedAt: Date.now(),
    sprintId,
  }
  state = [...state, task]
  save()
  return task
}

export function updateTask(id: string, patch: Partial<TaskItem>): TaskItem | null {
  const i = state.findIndex((t) => t.id === id)
  if (i < 0) return null
  state[i] = { ...state[i], ...patch, updatedAt: Date.now() }
  save()
  return state[i]
}

export function removeTask(id: string): boolean {
  const prev = state.length
  state = state.filter((t) => t.id !== id)
  if (state.length === prev) return false
  save()
  return true
}

export function subscribe(fn: () => void): () => void {
  subs.add(fn)
  return () => subs.delete(fn)
}

export function getTasksBySprint(sprintId: string): TaskItem[] {
  return state.filter((t) => t.sprintId === sprintId)
}
