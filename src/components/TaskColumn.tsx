import { useState } from 'react'
import type { TaskItem } from '../api/tasksV2'
import { updateTask } from '../api/tasksV2'

type Status = 'backlog' | 'doing' | 'done'

interface TaskColumnProps {
  status: Status
  tasks: TaskItem[]
  onRefresh: () => void
}

const labels: Record<Status, string> = {
  backlog: 'Backlog',
  doing: 'Doing',
  done: 'Done',
}

export function TaskColumn({ status, tasks, onRefresh }: TaskColumnProps) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [titleDraft, setTitleDraft] = useState('')

  const list = tasks.filter((t) => t.status === status)

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const id = e.dataTransfer.getData('taskId')
    if (!id) return
    updateTask(id, { status })
    onRefresh()
  }

  const handleDragOver = (e: React.DragEvent) => e.preventDefault()

  const startEdit = (t: TaskItem) => {
    setEditingId(t.id)
    setTitleDraft(t.title)
  }

  const saveEdit = () => {
    if (editingId && titleDraft.trim()) {
      updateTask(editingId, { title: titleDraft.trim() })
      onRefresh()
    }
    setEditingId(null)
  }

  return (
    <div
      className="column"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <h3>{labels[status]}</h3>
      {list.map((t) => (
        <div
          key={t.id}
          className="card"
          draggable
          onDragStart={(e) => e.dataTransfer.setData('taskId', t.id)}
        >
          {editingId === t.id ? (
            <input
              value={titleDraft}
              onChange={(e) => setTitleDraft(e.target.value)}
              onBlur={saveEdit}
              onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
              autoFocus
            />
          ) : (
            <span onDoubleClick={() => startEdit(t)}>{t.title}</span>
          )}
        </div>
      ))}
    </div>
  )
}
