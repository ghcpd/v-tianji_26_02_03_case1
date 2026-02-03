import { useState, useEffect } from 'react'
import { getTasks, subscribe } from '../api/tasksV2'

const SPRINT_KEY = 'task-board-sprints'
interface Sprint {
  id: string
  name: string
  endDate: string
}

function loadSprints(): Sprint[] {
  try {
    const raw = localStorage.getItem(SPRINT_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveSprints(s: Sprint[]) {
  localStorage.setItem(SPRINT_KEY, JSON.stringify(s))
}

export function SprintPanel() {
  const [sprints, setSprints] = useState<Sprint[]>(loadSprints)
  const [tasks, setTasks] = useState(getTasks)
  const [name, setName] = useState('')

  useEffect(() => {
    const unsub = subscribe(() => setTasks(getTasks()))
    return unsub
  }, [])

  const addSprint = () => {
    if (!name.trim()) return
    const s: Sprint = {
      id: `s-${Date.now()}`,
      name: name.trim(),
      endDate: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10),
    }
    const next = [...sprints, s]
    setSprints(next)
    saveSprints(next)
    setName('')
  }

  const bySprint = (sprintId: string) => tasks.filter((t) => t.sprintId === sprintId)

  return (
    <aside className="sprint-panel">
      <h3>Sprints</h3>
      <div className="sprint-add">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Sprint name"
          onKeyDown={(e) => e.key === 'Enter' && addSprint()}
        />
        <button type="button" onClick={addSprint}>Add</button>
      </div>
      <ul>
        {sprints.map((s) => (
          <li key={s.id}>
            <strong>{s.name}</strong> — {bySprint(s.id).length} tasks — {s.endDate}
          </li>
        ))}
      </ul>
    </aside>
  )
}
