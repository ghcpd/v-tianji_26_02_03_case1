import { useState, useEffect } from 'react'
import { getTasks, subscribe } from './api/tasksV2'
import { hydrateV2FromV1 } from './api/sync'
import { TaskColumn } from './components/TaskColumn'
import { SprintPanel } from './components/SprintPanel'
import { AddTask } from './components/AddTask'

function App() {
  const [tasks, setTasks] = useState(getTasks)

  useEffect(() => {
    hydrateV2FromV1()
    setTasks(getTasks())
  }, [])

  useEffect(() => {
    const unsub = subscribe(() => setTasks(getTasks()))
    return unsub
  }, [])

  const refresh = () => setTasks(getTasks())

  return (
    <div className="app">
      <header>
        <h1>Task Board</h1>
        <AddTask onRefresh={refresh} />
      </header>
      <div className="board">
        <TaskColumn status="backlog" tasks={tasks} onRefresh={refresh} />
        <TaskColumn status="doing" tasks={tasks} onRefresh={refresh} />
        <TaskColumn status="done" tasks={tasks} onRefresh={refresh} />
        <SprintPanel />
      </div>
    </div>
  )
}

export default App
