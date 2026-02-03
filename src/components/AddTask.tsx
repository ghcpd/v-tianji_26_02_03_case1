import { useState } from 'react'
import { addTaskV1 } from '../api/tasksV1'
import { addTask } from '../api/tasksV2'

interface AddTaskProps {
  onRefresh: () => void
}

export function AddTask({ onRefresh }: AddTaskProps) {
  const [title, setTitle] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    addTaskV1(title.trim())
    addTask(title.trim())
    setTitle('')
    onRefresh()
  }

  return (
    <form className="add-task" onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New task"
      />
      <button type="submit">Add</button>
    </form>
  )
}
